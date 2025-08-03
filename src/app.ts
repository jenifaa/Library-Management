import express, { Application, Request, Response } from "express";
import { model, Schema } from "mongoose";
const app: Application = express();

const librarySchema = new Schema({
  title: { type: String, require: true },
  author: { type: String, require: true },
  genre: {
    type: String,
    require: true,
    enum: [
      "FICTION",
      "NON_FICTION",
      "SCIENCE",
      "HISTORY",
      "BIOGRAPHY",
      "FANTASY",
    ],
  },
  isbn: { type: String, require: true },
  description: String,
  copies: { type: Number, require: true },
  available: { type: Boolean, default: true },
});
const Library = model("Library", librarySchema);
app.post("/api/books", async (req: Request, res: Response) => {
  const myLibrary = new Library({
    title: "The Theory of Everything",
    author: "Stephen Hawking",
    genre: "SCIENCE",
    isbn: "9780553380163",
    description: "An overview of cosmology and black holes.",
    copies: 5,
    available: true,
  });
  await myLibrary.save();
  res.status(201).json({
    success: true,
    message: "Book created successfully",
    data: myLibrary,
  });
});
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

export default app;
