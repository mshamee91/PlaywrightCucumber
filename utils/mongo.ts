import { MongoClient, Db } from "mongodb";

const mongoURL = process.env.MONGO_URL;
const mongoDB = process.env.MONGO_DB;

if (!mongoURL) {
    throw new Error("MONGO url is missing");
}

export const mongoClient = new MongoClient(mongoURL);

export async function connectMongoDB(): Promise<Db> {
    await mongoClient.connect();
    return mongoClient.db(mongoDB);
}

export async function disconnectMongoDB() {
    await mongoClient.close();
}