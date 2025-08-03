import { Server } from "http";
import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import mongoose from "mongoose";
let server: Server;
const port = 3000;
async function main() {
  try {
    await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.5lka3.mongodb.net/library-management?retryWrites=true&w=majority&appName=Cluster0`)
    server = app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}
main();
