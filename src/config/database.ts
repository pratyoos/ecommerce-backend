import mongoose from "mongoose";
import { env } from "./env";

const connectDatabase = async (): Promise<void> => {
  try {
    const data = await mongoose.connect(env.MONGO_URI);
    console.log(`MongoDB connected with server: ${data.connection.host}`);
  }
  catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDatabase;