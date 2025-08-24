import mongoose from "mongoose";

// Defining the User schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  storageLimit: { type: Number, default: 15 * 1024 * 1024 * 1024 }, // 15GB default
});

// Named export of the User model
export const User = mongoose.model("User", userSchema);
