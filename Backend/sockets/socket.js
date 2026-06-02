import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

let io = null;

const extractToken = (socket) => {
  const authToken = socket.handshake?.auth?.token;
  if (authToken) return authToken;

  const header = socket.handshake?.headers?.authorization || "";
  if (header.startsWith("Bearer ")) {
    return header.split(" ")[1];
  }

  return "";
};

const initializeSocket = (httpServer, corsOrigins = ["http://localhost:5173"]) => {
  io = new Server(httpServer, {
    cors: {
      origin: corsOrigins,
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {
      const token = extractToken(socket);
      if (!token) {
        return next(new Error("Unauthorized: token missing"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("_id role");
      if (!user) {
        return next(new Error("Unauthorized: user not found"));
      }

      socket.user = {
        id: String(user._id),
        role: user.role || "user",
      };
      return next();
    } catch (error) {
      return next(new Error("Unauthorized socket connection"));
    }
  });

  io.on("connection", (socket) => {
    if (socket?.user?.id) {
      socket.join(`user:${socket.user.id}`);
    }

    if (socket?.user?.role) {
      socket.join(`role:${socket.user.role}`);
    }
  });

  return io;
};

const getSocketInstance = () => io;

const emitNotification = (notification) => {
  if (!io || !notification) return;

  const payload = notification.toObject ? notification.toObject() : notification;

  const targetUserId = payload.targetUser?.toString();

  if (targetUserId) {
    io.to(`user:${targetUserId}`).emit("notification:new", payload);
    return;
  }

  const targetRole = payload.targetRole || "admin";
  io.to(`role:${targetRole}`).emit("notification:new", payload);

};

export { initializeSocket, getSocketInstance, emitNotification };
