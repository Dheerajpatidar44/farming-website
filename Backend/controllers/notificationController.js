import Notification from "../models/Notification.js";
import { emitNotification } from "../sockets/socket.js";

const getNotifications = async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 50, 200);
    const unreadOnly = req.query.unreadOnly === "true";
    const type = req.query.type;
    const targetRole = req.user?.role === "admin" ? "admin" : "user";

    const query = { targetRole };

    if (targetRole === "user") {
      query.$or = [
        { targetRole: "user", targetUser: req.user._id }, // sent to this specific user
        { targetRole: "user", targetUser: null },           // broadcast to all users
      ];
      delete query.targetRole; // remove the top-level one since $or handles it now
    }

    if (unreadOnly) query.isRead = false;
    if (type) query.type = type;

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit);

    // Ensure the count uses the same base filters (targetUser rules and type)
    const countQuery = { ...query, isRead: false };
    
    const unreadCount = await Notification.countDocuments(countQuery);

    res.status(200).json({ notifications, unreadCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNotification = async (req, res) => {
  const { title, message, type, targetRole, targetUserId, meta } = req.body;

  if (!title || !message) {
    return res.status(400).json({ message: "Title and message are required" });
  }

  try {
    const notification = await Notification.create({
      title,
      message,
      type: type || "general",
      targetRole: targetUserId ? "user" : targetRole || "admin",
      targetUser: targetUserId || null,
      meta: meta || {},
      createdBy: req.user?._id || null,
    });

    emitNotification(notification);
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markNotificationRead = async (req, res) => {
  try {
    const targetRole = req.user?.role === "admin" ? "admin" : "user";
    const notification = await Notification.findById(req.params.id);
    if (!notification || notification.targetRole !== targetRole) {
      return res.status(404).json({ message: "Notification not found" });
    }

    notification.isRead = true;
    const updated = await notification.save();

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markAllNotificationsRead = async (req, res) => {
  try {
    const targetRole = req.user?.role === "admin" ? "admin" : "user";
    const result = await Notification.updateMany(
      { targetRole, isRead: false },
      { $set: { isRead: true } },
    );

    res.status(200).json({
      message: "All notifications marked as read",
      modifiedCount: result.modifiedCount || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteNotification = async (req, res) => {
  try {
    const targetRole = req.user?.role === "admin" ? "admin" : "user";
    const notification = await Notification.findById(req.params.id);
    if (!notification || notification.targetRole !== targetRole) {
      return res.status(404).json({ message: "Notification not found" });
    }

    await notification.deleteOne();
    res.status(200).json({ message: "Notification deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markNotificationsReadByType = async (req, res) => {
  try {
    const { type } = req.params;
    const targetRole = req.user?.role === "admin" ? "admin" : "user";
    const result = await Notification.updateMany(
      { targetRole, type, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      message: `Notifications of type ${type} marked as read`,
      modifiedCount: result.modifiedCount || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getNotifications,
  createNotification,
  markNotificationRead,
  markAllNotificationsRead,
  markNotificationsReadByType,
  deleteNotification,
};
