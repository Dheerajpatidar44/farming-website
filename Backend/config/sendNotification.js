import Notification from "../models/Notification.js";
import { emitNotification } from "../sockets/socket.js";

const sendNotification = async ({
  title,
  message,
  type = "general",
  targetRole = "admin",
  meta = {},
  createdBy = null,
}) => {
  if (!title || !message) {
    throw new Error("title and message are required for notification");
  }

  const notification = await Notification.create({
    title,
    message,
    type,
    targetRole,
    meta,
    createdBy,
  });

  emitNotification(notification);
  return notification;
};

export { sendNotification };
