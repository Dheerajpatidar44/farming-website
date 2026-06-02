import express from "express";
import { createOrder, getAllOrders, getMyOrders, getOrderById, getRazorpayKey, verifyPayment, updateOrderStatus } from "../controllers/paymentController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/key", getRazorpayKey);
router.post("/create-order", createOrder);
router.post("/verify", verifyPayment);
router.get("/orders", protect, adminOnly, getAllOrders);
router.get("/my-orders", protect, getMyOrders);
router.get("/order/:id", protect, getOrderById);
router.put("/orders/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
