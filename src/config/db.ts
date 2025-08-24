// server/src/config/db.ts
import mongoose from "mongoose";
// server/src/config/db.ts
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();


export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB connection error:", err);
    process.exit(1);
  }
};
