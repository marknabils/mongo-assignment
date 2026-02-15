import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import * as booksController from "../controller/books.controller.js";

const router = express.Router();

router.post("/", asyncHandler(booksController.create));
router.post("/batch", asyncHandler(booksController.batchInsert));
router.patch("/:title", asyncHandler(booksController.update));
router.delete("/before-year", asyncHandler(booksController.deleteOld));

export default router;
