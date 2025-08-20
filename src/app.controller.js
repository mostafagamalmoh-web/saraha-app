import path from "node:path";
import * as dotenv from "dotenv";
// dotenv.config({ path: path.resolve("./src/config/.env.dev") });
dotenv.config({});

import express from "express";
import authController from "./modules/auth/auth.controller.js";
import userController from "./modules/user/user.controller.js";
import messageController from "./modules/message/message.controller.js";
import connectDB from "./DB/connection.db.js";
import cors from "cors";
import "./config/cronJobs.js";
import { globalErrorHandler } from "./utils/response.js";
import morgan from "morgan";

async function bootstrap() {
  const app = express();
  app.use(cors());

  app.use(morgan("dev"));

  // Convert Json buffer data \
  app.use(express.json());
  // multer \
  app.use("/upload", express.static(path.resolve("./src/upload")));
  const port = process.env.PORT || 5000;
  // DB \
  await connectDB();
  // App-router \

  app.get("/", (req, res) => {
    res.json({ message: "Welcome to Blog app with express " });
  });
  app.use("/auth", authController);
  app.use("/user", userController);
  app.use("/message", messageController);
  app.all("{/*dummy}", (req, res) => {
    res.status(404).json({ message: "In-valid routing " });
  });
  app.use(globalErrorHandler);
  return app.listen(port, () => {
    console.log(`Server running on ${port} `);
  });
}

export default bootstrap;
