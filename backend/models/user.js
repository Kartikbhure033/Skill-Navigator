import { getDatabase } from '../config/database.js';

async function users() {
  return (await getDatabase()).collection('users');
}

export async function createUser(account) {
  await (await users()).insertOne({ ...account, passwordVersion: 0, createdAt: new Date() });
}

export async function findUserByEmail(email) {
  return (await users()).findOne({ email });
}

export async function findUserById(id) {
  return (await users()).findOne({ _id: id }, { projection: { email: 1, fullName: 1, passwordVersion: 1 } });
}

export async function storeReset(id, reset) {
  await (await users()).updateOne({ _id: id }, { $set: { reset } });
}

export async function clearReset(id, digest) {
  await (await users()).updateOne({ _id: id, 'reset.digest': digest }, { $unset: { reset: '' } });
}

export async function replacePassword(digest, passwordHash) {
  return (await users()).updateOne(
    { 'reset.digest': digest, 'reset.expiresAt': { $gt: new Date() } },
    { $set: { passwordHash }, $unset: { reset: '' }, $inc: { passwordVersion: 1 } },
  );
}
