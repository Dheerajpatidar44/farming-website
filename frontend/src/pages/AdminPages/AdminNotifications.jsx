import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";
import { connectSocket } from "../../utils/socketClient";

const AdminNotifications = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.admin);
  const token = user?.token || "";
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emitUnreadCount = (count) => {
    window.dispatchEvent(
      new CustomEvent("notifications:unread-count", {
        detail: { role: "admin", count: Number(count) || 0 },
      })
    );
  };

  const fetchNotifications = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/notifications?unreadOnly=true`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch notifications");

      setNotifications(Array.isArray(data.notifications) ? data.notifications : []);
      const count = Number(data.unreadCount) || 0;
      setUnreadCount(count);
      emitUnreadCount(count);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [token]);

  useEffect(() => {
    if (!token || user?.role !== "admin") return undefined;

    const socket = connectSocket(token);
    if (!socket) return undefined;

    const onNewNotification = (payload) => {
      if (!payload || payload.targetRole !== "admin") return;

      setNotifications((prev) => {
        const exists = prev.some((item) => item._id === payload._id);
        if (exists) return prev;
        return [payload, ...prev];
      });
      setUnreadCount((prev) => {
        const next = prev + 1;
        emitUnreadCount(next);
        return next;
      });
    };

    socket.on("notification:new", onNewNotification);

    return () => {
      socket.off("notification:new", onNewNotification);
    };
  }, [token, user?.role]);

  const markAsRead = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/notifications/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to mark as read");
      setNotifications((prev) => prev.filter((item) => item._id !== id));
      setUnreadCount((prev) => {
        const next = Math.max(prev - 1, 0);
        emitUnreadCount(next);
        return next;
      });
    } catch (err) {
      setError(err.message || "Failed to mark notification");
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/notifications/read-all`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to mark all as read");
      setNotifications([]);
      setUnreadCount(0);
      emitUnreadCount(0);
    } catch (err) {
      setError(err.message || "Failed to mark all notifications");
    }
  };

  const deleteNotification = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/notifications/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete notification");
      setNotifications((prev) => prev.filter((item) => item._id !== id));
      setUnreadCount((prev) => {
        const next = Math.max(prev - 1, 0);
        emitUnreadCount(next);
        return next;
      });
    } catch (err) {
      setError(err.message || "Failed to delete notification");
    }
  };

  const getRelatedRoute = (notification) => {
    const type = notification?.type || "general";

    if (type === "contact") return "/admin/contact";
    if (type === "soil-test") return "/admin/soil-testing";
    if (type === "blog") return "/admin/blogs";
    if (type === "product") {
      if (notification?.meta?.orderId) return "/admin/orders";
      return "/admin/products";
    }
    return "/admin";
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-4 sm:p-6">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-5 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#1f8f5f]">Admin Notifications</h1>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
              Unread: {unreadCount}
            </span>
            <button
              onClick={markAllAsRead}
              className="rounded-md bg-[#1f8f5f] px-3 py-1.5 text-sm text-white hover:bg-[#18754d]"
            >
              Mark All Read
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <p className="mt-6 text-gray-600">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p className="mt-6 text-gray-600">No notifications found.</p>
        ) : (
          <div className="mt-6 space-y-3">
            {notifications.map((item) => (
              <article
                key={item._id}
                className={`rounded-lg border p-4 shadow-sm ${
                  item.isRead ? "border-gray-200 bg-gray-50" : "border-green-200 bg-green-50/40"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{item.title}</h2>
                    <p className="mt-1 text-sm text-gray-700">{item.message}</p>
                    <p className="mt-2 text-xs text-gray-500">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!item.isRead && (
                      <button
                        onClick={() => markAsRead(item._id)}
                        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => navigate(getRelatedRoute(item))}
                      className="rounded-md bg-[#1f8f5f] px-3 py-1.5 text-sm text-white hover:bg-[#18754d]"
                    >
                      Open
                    </button>
                    <button
                      onClick={() => deleteNotification(item._id)}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminNotifications;
