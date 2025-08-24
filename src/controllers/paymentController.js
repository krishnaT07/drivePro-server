import Razorpay from "razorpay";
import crypto from "crypto";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
export const createOrder = async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100, // convert to paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Verify payment and upgrade storage
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, extraStorage } =
      req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      // ✅ Payment success → upgrade quota
      await User.findByIdAndUpdate(userId, { $inc: { storageLimit: extraStorage } });
      res.json({ success: true, message: "Storage upgraded successfully" });
    } else {
      res.status(400).json({ success: false, message: "Invalid signature" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const getPlans = async (req, res) => {
  try {
    const plans = [
      { id: "100GB", name: "100 GB", storage: 100 * 1024 * 1024 * 1024, price: 199 },
      { id: "200GB", name: "200 GB", storage: 200 * 1024 * 1024 * 1024, price: 299 },
      { id: "1TB", name: "1 TB", storage: 1024 * 1024 * 1024 * 1024, price: 999 },
    ];
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
if (expectedSignature === razorpay_signature) {
  await User.findByIdAndUpdate(userId, { $inc: { storageLimit: extraStorage } });

  await Transaction.create({
    userId,
    planName: req.body.planName,
    amount: req.body.amount,
    storageAdded: extraStorage,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    status: "success",
  });

  res.json({ success: true, message: "Storage upgraded successfully" });
} else {
  await Transaction.create({
    userId,
    planName: req.body.planName,
    amount: req.body.amount,
    storageAdded: req.body.extraStorage,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    status: "failed",
  });

  res.status(400).json({ success: false, message: "Invalid signature" });
}