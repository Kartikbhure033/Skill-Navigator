import { MongoClient } from 'mongodb';

let connection;

export function getDatabase() {
  if (!process.env.MONGODB_URI) {
    throw Object.assign(new Error('Configure MONGODB_URI to use accounts.'), { status: 503 });
  }

  connection ??= connect().catch(error => {
    connection = undefined;
    throw error;
  });
  return connection;
}

async function connect() {
  const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'skill_navigator');
    await Promise.all([
      db.collection('users').createIndex({ email: 1 }, { unique: true }),
      db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      db.collection('users').createIndex({ 'reset.digest': 1 }, { sparse: true }),
    ]);
    return db;
  } catch (error) {
    await client.close();
    throw Object.assign(new Error('Account storage is unavailable.'), { status: 503, cause: error });
  }
}
