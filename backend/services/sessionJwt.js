import { SignJWT, jwtVerify } from 'jose';

const issuer = 'skill-navigator';
const audience = 'skill-navigator-web';
const algorithm = 'HS256';

function signingKey() {
  const secret = process.env.JWT_SECRET?.trim() ?? '';
  if (Buffer.byteLength(secret) < 32) {
    throw Object.assign(new Error('Set JWT_SECRET to a random value of at least 32 bytes.'), { status: 503 });
  }
  return Buffer.from(secret);
}

export function signSessionJwt(userId, sessionId, expiresAt) {
  return new SignJWT({})
    .setProtectedHeader({ alg: algorithm, typ: 'JWT' })
    .setIssuer(issuer)
    .setAudience(audience)
    .setSubject(userId.toString())
    .setJti(sessionId)
    .setIssuedAt()
    .setExpirationTime(Math.floor(expiresAt.getTime() / 1000))
    .sign(signingKey());
}

export async function verifySessionJwt(value) {
  if (!value || value.split('.').length !== 3) return null;
  const key = signingKey();

  try {
    const { payload } = await jwtVerify(value, key, {
      algorithms: [algorithm],
      issuer,
      audience,
      typ: 'JWT',
      requiredClaims: ['sub', 'jti', 'iat', 'exp'],
    });
    return typeof payload.sub === 'string' && typeof payload.jti === 'string' ? payload : null;
  } catch {
    return null;
  }
}
