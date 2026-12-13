import { getDatabase } from '../config/database.js';

async function sessions() {
  return (await getDatabase()).collection('sessions');
}

export async function createSession(digest, user, expiresAt) {
  await (await sessions()).insertOne({
    _id: digest,
    userId: user._id,
    passwordVersion: user.passwordVersion,
    expiresAt,
  });
}

export async function findSession(digest) {
  return (await sessions()).findOne({ _id: digest, expiresAt: { $gt: new Date() } });
}

export async function deleteSession(digest) {
  await (await sessions()).deleteOne({ _id: digest });
}
