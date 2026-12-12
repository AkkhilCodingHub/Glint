import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    '[MongoDB]: MONGODB_URI is not defined. Configure your online MongoDB Atlas URI in .env.local or environment variables.'
  );
}

const globalStore = global as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

async function createClient(): Promise<MongoClient> {
  const client = new MongoClient(uri!, {
    serverSelectionTimeoutMS: 10000,
  });
  await client.connect();
  console.log('[MongoDB]: Connected to online MongoDB server successfully.');
  return client;
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  if (!globalStore._mongoClientPromise) {
    globalStore._mongoClientPromise = createClient();
  }
  clientPromise = globalStore._mongoClientPromise;
} else {
  clientPromise = createClient();
}

export default clientPromise;
