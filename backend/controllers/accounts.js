import * as users from '../models/user.js';
import * as sessions from '../models/session.js';
import { digest, hashPassword, token, verifyPassword } from '../services/credentials.js';
import { resetMailAvailable, sendResetMail } from '../services/resetMail.js';
import { signSessionJwt, verifySessionJwt } from '../services/sessionJwt.js';

const cookie = 'skill_navigator_session';
const cookieOptions = { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production' };
const day = 24 * 60 * 60 * 1000;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;

function cleanEmail(value) {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
}

function validPassword(value) {
  return typeof value === 'string' && value.length >= 6 && value.length <= 128;
}

function readSession(request) {
  const entry = request.headers.cookie?.split(';').map(item => item.trim())
    .find(item => item.startsWith(cookie + '='));
  const value = entry?.slice(cookie.length + 1);
  return verifySessionJwt(value);
}

export async function register(request, response) {
  const { email: submittedEmail, password, fullName: submittedName } = request.body ?? {};
  const email = cleanEmail(submittedEmail);
  const fullName = typeof submittedName === 'string' ? submittedName.trim() : '';

  if (!email || !validPassword(password) || !fullName || fullName.length > 120) {
    return response.status(400).json({ message: 'Enter a valid name, email, and password of 6 to 128 characters.' });
  }

  try {
    await users.createUser({ email, fullName, passwordHash: await hashPassword(password) });
    return response.status(201).end();
  } catch (error) {
    if (error.code === 11000) return response.status(409).json({ message: 'An account with this email already exists.' });
    throw error;
  }
}

export async function login(request, response) {
  const { email: submittedEmail, password, remember } = request.body ?? {};
  const email = cleanEmail(submittedEmail);
  if (!email || !validPassword(password)) return response.status(401).json({ message: 'Invalid email or password.' });

  const user = await users.findUserByEmail(email);
  if (!(await verifyPassword(password, user?.passwordHash))) {
    return response.status(401).json({ message: 'Invalid email or password.' });
  }

  const oldSession = await readSession(request);
  const sessionId = token();
  const maxAge = remember === true ? 30 * day : day;
  const expiresAt = new Date(Date.now() + maxAge);
  const value = await signSessionJwt(user._id, sessionId, expiresAt);
  if (oldSession) await sessions.deleteSession(digest(oldSession.jti));
  await sessions.createSession(digest(sessionId), user, expiresAt);

  response.cookie(cookie, value, { ...cookieOptions, ...(remember === true ? { maxAge } : {}) });
  return response.status(204).end();
}

export async function profile(request, response) {
  const claims = await readSession(request);
  const session = claims ? await sessions.findSession(digest(claims.jti)) : null;
  const user = session && session.userId.toString() === claims.sub
    ? await users.findUserById(session.userId)
    : null;

  return response.json({
    user: user && user.passwordVersion === session.passwordVersion
      ? { fullName: user.fullName, email: user.email }
      : null,
  });
}

export async function logout(request, response) {
  const claims = await readSession(request);
  if (claims) await sessions.deleteSession(digest(claims.jti));
  return response.clearCookie(cookie, cookieOptions).status(204).end();
}

export async function requestReset(request, response) {
  const email = cleanEmail(request.body?.email);
  if (!email) return response.status(400).json({ message: 'Enter a valid email address.' });
  if (!resetMailAvailable()) return response.status(503).json({ message: 'Password reset email is unavailable.' });

  const user = await users.findUserByEmail(email);
  if (user) {
    const value = token();
    const hash = digest(value);
    await users.storeReset(user._id, { digest: hash, expiresAt: new Date(Date.now() + 30 * 60 * 1000) });
    try {
      await sendResetMail(user.email, value);
    } catch (error) {
      await users.clearReset(user._id, hash);
      console.error('Could not send password reset email:', error.code);
    }
  }
  return response.status(204).end();
}

export async function resetPassword(request, response) {
  const { token: value, password } = request.body ?? {};
  if (typeof value !== 'string' || !tokenPattern.test(value) || !validPassword(password)) {
    return response.status(400).json({ message: 'Enter a valid reset link and password of 6 to 128 characters.' });
  }

  const result = await users.replacePassword(digest(value), await hashPassword(password));
  if (!result.modifiedCount) return response.status(400).json({ message: 'This password reset link has expired or been used.' });
  return response.clearCookie(cookie, cookieOptions).status(204).end();
}
