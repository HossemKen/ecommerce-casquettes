import { MongoClient, type Db } from "mongodb";

// Cached connection so we reuse a single client across hot-reloads (dev)
// and serverless invocations (Vercel). This is the official Next.js pattern.

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "casquettes";

let clientPromise: Promise<MongoClient> | null = null;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isDbConfigured(): boolean {
  return Boolean(uri && uri.startsWith("mongodb"));
}

function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Copy .env.example to .env.local and add your MongoDB Atlas connection string."
    );
  }
  if (process.env.NODE_ENV === "development") {
    // Reuse across HMR reloads in dev.
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    return global._mongoClientPromise;
  }
  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }
  return clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}
