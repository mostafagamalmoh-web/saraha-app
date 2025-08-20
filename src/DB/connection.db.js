import mongoose from "mongoose";
import {config} from "dotenv"
// checkDB \\
const connectDB = async () => {
  try {
    const uri = process.env.DB_URI
    const result = await mongoose.connect(uri , {
    });
    console.log(`DB connected successfully 🌐`);
  } catch (error) {
    console.log({
      message: "Failed to connect",
      error,
      info: error.message,
      stack: error.stack,
    });
  }
};

export default connectDB
