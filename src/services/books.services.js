import { getDB } from "../config/db.js";

const getCollection = () => getDB().collection("books");

export const createBook = async (data) => {
  return await getCollection().insertOne({
    title: data.title
  });
};

export const insertManyBooks = async (books) => {
  return await getCollection().insertMany(books);
};

export const updateBookByTitle = async (title, year) => {
  return await getCollection().updateOne(
    { title },
    { $set: { year } }
  );
};

export const findByTitle = async (title) => {
  return await getCollection().findOne({ title });
};

export const deleteBeforeYear = async (year) => {
  return await getCollection().deleteMany({
    year: { $lt: year }
  });
};
