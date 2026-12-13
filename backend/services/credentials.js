import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriveKey = promisify(scrypt);
const dummySalt = randomBytes(16).toString('hex');

export function token() {
  return randomBytes(32).toString('base64url');
}

export function digest(value) {
  return createHash('sha256').update(value).digest('hex');
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const key = await deriveKey(password, salt, 64);
  return `${salt}:${key.toString('hex')}`;
}

export async function verifyPassword(password, stored) {
  const [salt, hex] = stored?.split(':') ?? [dummySalt, '0'.repeat(128)];
  const key = await deriveKey(password, salt, 64);
  return timingSafeEqual(key, Buffer.from(hex, 'hex')) && Boolean(stored);
}
