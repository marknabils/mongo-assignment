import { getDB } from "../config/db.js";

const getCollection = () => getDB().collection("logs");

export const createLog = async (data) => {
  return await getCollection().insertOne({
    message: data.message,
    level: data.level || "info",
    createdAt: new Date()
  });
};
