import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";
import { connectSocket } from "../../utils/socketClient";

const UserNotifications = () => {
  const user = useSelector((state) => state.auth.user);
  const token = user?.token || "";
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emitUnreadCount = (count) => {
    window.dispatchEvent(
      new CustomEvent("notifications:unread-count", {
        detail: { role: "user", count: Number(count) || 0 },
      })
    );
  };

  const fetchNotifications = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/notifications`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.message || "Failed to fetch notifications");

      setNotifications(
        Array.isArray(data.notifications) ? data.notifications : [],
      );
      setUnreadCount(Number(data.unreadCount) || 0);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to fetch notifications");
    } finally {
      setLoading(false);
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

  useEffect(() => {
    fetchNotifications();
  }, [token]);

  useEffect(() => {
    if (!token || user?.role !== "user") return undefined;

    const socket = connectSocket(token);
    if (!socket) return undefined;

    const onNewNotification = (payload) => {
      if (!payload) return;

      const currentUserId = user?._id;

      // block notifications not meant for this user
      if (payload.targetUser && payload.targetUser !== currentUserId) {
        return;
      }

      setNotifications((prev) => {
        const exists = prev.some((item) => item._id === payload._id);
        if (exists) return prev;
        return [payload, ...prev];
      });

      setUnreadCount((prev) => prev + 1);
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
      await fetchNotifications();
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
      if (!res.ok)
        throw new Error(data.message || "Failed to mark all as read");
      await fetchNotifications();
    } catch (err) {
      setError(err.message || "Failed to mark all notifications");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fff8] px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#31885E]">
            My Notifications
          </h1>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#ecf8f1] px-3 py-1 text-sm font-semibold text-[#2b6e4f]">
              Unread: {unreadCount}
            </span>
            <button
              onClick={markAllAsRead}
              className="rounded-md bg-[#31885E] px-3 py-1.5 text-sm text-white hover:bg-[#256c48]"
            >
              Mark All Read
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="mt-6 text-gray-600">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p className="mt-6 text-gray-600">No notifications yet.</p>
        ) : (
          <div className="mt-6 space-y-3">
            {notifications.map((item) => (
              <article
                key={item._id}
                className={`rounded-lg border p-4 ${item.isRead
                  ? "border-gray-200 bg-gray-50"
                  : "border-[#bde1cd] bg-[#f4fbf7]"
                  }`}
              >
                <h2 className="text-base font-semibold text-gray-900">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-gray-700">{item.message}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-xs text-gray-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                  <div className="flex gap-2">   {!item.isRead && (
                    <button
                      onClick={() => markAsRead(item._id)}
                      className="rounded-md bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700"
                    >
                      Mark Read
                    </button>
                  )}
                    <button
                      onClick={() => deleteNotification(item._id)}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700"
                    >
                      Delete
                    </button></div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserNotifications;
