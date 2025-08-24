import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getPlans } from "../controllers/paymentController.js";
import Transaction from "../models/Transaction.js";

router.get("/history", authMiddleware, async (req, res) => {
  try {
    const history = await Transaction.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.get("/plans", authMiddleware, getPlans);


const router = express.Router();

router.post("/create-order", authMiddleware, createOrder);
router.post("/verify-payment", authMiddleware, verifyPayment);

export default router;
