import express from "express";
import booksRoutes from "./routes/books.routes.js";
//import logsRoutes from "./routes/logs.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.use("/books", booksRoutes);
//app.use("/logs", logsRoutes);

app.use(errorHandler);

export default app;
