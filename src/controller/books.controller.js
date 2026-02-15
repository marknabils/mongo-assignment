import * as booksService from "../services/books.services.js";

export const create = async (req, res) => {
  const result = await booksService.createBook(req.body);

  res.status(201).json({
    message: "Book inserted",
    insertedId: result.insertedId
  });
};

export const batchInsert = async (req, res) => {
  const result = await booksService.insertManyBooks(req.body);

  res.status(201).json({
    message: "Books inserted",
    count: result.insertedCount
  });
};

export const update = async (req, res) => {
  const result = await booksService.updateBookByTitle(
    req.params.title,
    2022
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json({ message: "Book updated" });
};

export const deleteOld = async (req, res) => {
  const result = await booksService.deleteBeforeYear(
    Number(req.query.year)
  );

  res.json({
    message: "Books deleted",
    deletedCount: result.deletedCount
  });
};
