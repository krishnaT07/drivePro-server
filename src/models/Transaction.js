import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    planName: String,
    amount: Number,
    storageAdded: Number, // in bytes
    razorpay_order_id: String,
    razorpay_payment_id: String,
    razorpay_signature: String,
    status: { type: String, default: "success" }, // success, failed
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
