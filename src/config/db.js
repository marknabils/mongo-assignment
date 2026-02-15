import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";

const dbName = 'libraryDB';

let db;

export async function connectDB(){

    const client = new MongoClient(url);

    await client.connect();

    db = client.db(dbName)

    console.log("connected to mongodb")
}

export function getDB(){
    return db
}