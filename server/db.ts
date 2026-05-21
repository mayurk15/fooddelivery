import { MongoClient, Db } from "mongodb";

if (!process.env.MONGODB_URI) {
  throw new Error(
    "MONGODB_URI must be set. Please provide a MongoDB connection string.",
  );
}

const client = new MongoClient(process.env.MONGODB_URI);

let db: Db;

export async function connectDB(): Promise<Db> {
  if (!db) {
    await client.connect();
    db = client.db(process.env.DB_NAME || "swiggy_clone");
    console.log("Connected to MongoDB");
  }
  return db;
}

export async function getDB(): Promise<Db> {
  if (!db) {
    return await connectDB();
  }
  return db;
}
