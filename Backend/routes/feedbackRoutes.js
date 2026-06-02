import express from "express";
import {
  submitFeedback,
  getPublicFeedbacks,
  getAllFeedbacks,
  updateFeedbackStatus,
  deleteFeedback,
} from "../controllers/feedbackController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route to get accepted feedbacks for home page
router.get("/public", getPublicFeedbacks);

// User route to submit feedback (Optional: can be made public if needed)
router.post("/", protect, submitFeedback);

// Admin routes
router.get("/", protect, adminOnly, getAllFeedbacks);
router.put("/:id", protect, adminOnly, updateFeedbackStatus);
router.delete("/:id", protect, adminOnly, deleteFeedback);

export default router;
