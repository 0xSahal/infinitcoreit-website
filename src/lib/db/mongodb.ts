import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "infinitcore";

type GlobalMongo = {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
};

const globalForMongo = globalThis as typeof globalThis & {
  __infinitcoreMongo?: GlobalMongo;
};

function getMongoState(): GlobalMongo {
  if (!globalForMongo.__infinitcoreMongo) {
    globalForMongo.__infinitcoreMongo = { client: null, promise: null };
  }
  return globalForMongo.__infinitcoreMongo;
}

async function getClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("Missing environment variable: MONGODB_URI");
  }

  const state = getMongoState();
  if (state.client) return state.client;

  if (!state.promise) {
    const client = new MongoClient(uri);
    state.promise = client
      .connect()
      .then((connected) => {
        state.client = connected;
        return connected;
      })
      .catch((error) => {
        state.promise = null;
        throw error;
      });
  }

  return state.promise;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(dbName);
}
