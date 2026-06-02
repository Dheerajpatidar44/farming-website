import express from "express";
import {
  getNotifications,
  createNotification,
  markNotificationRead,
  markAllNotificationsRead,
  markNotificationsReadByType,
  deleteNotification,
} from "../controllers/notificationController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getNotifications);
router.post("/", protect, adminOnly, createNotification);
router.patch("/read-all", protect, markAllNotificationsRead);
router.patch("/read-type/:type", protect, markNotificationsReadByType);
router.patch("/:id/read", protect, markNotificationRead);
router.delete("/:id", protect, deleteNotification);

export default router;
