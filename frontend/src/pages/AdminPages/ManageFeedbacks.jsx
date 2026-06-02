import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const ManageFeedbacks = () => {
  const token = useSelector((state) => state.auth.admin?.token || "");

  useEffect(() => {
    const markAsRead = async () => {
      try {
        await fetch(`${BASE_URL}/api/notifications/read-type/feedback`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        // Fetch new total unread count to update the bell icon
        const res = await fetch(`${BASE_URL}/api/notifications?unreadOnly=true&limit=1`, {
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok) {
          window.dispatchEvent(
            new CustomEvent("notifications:unread-count", {
              detail: { role: "admin", count: data.unreadCount },
            })
          );
          // NEW: Clear feedback-specific unread count in header
          window.dispatchEvent(new CustomEvent("notifications:feedback-read"));
        }
      } catch (err) {
        console.error("Error marking feedback notifications as read:", err);
      }
    };
    if (token) markAsRead();
  }, [token]);

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchFeedbacks = async () => {
    if (!token) {
      setError("Admin token missing. Login again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/feedbacks`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load feedbacks");
      setFeedbacks(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load feedbacks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [token]);

  const filteredFeedbacks = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return feedbacks;

    return feedbacks.filter((f) =>
      [f.name, f.location, f.feedback, f.status]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [feedbacks, search]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      const res = await fetch(`${BASE_URL}/api/feedbacks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update status");

      setFeedbacks((prev) =>
        prev.map((f) => (f._id === id ? { ...f, status: newStatus } : f))
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;
    try {
      setUpdatingId(id);
      const res = await fetch(`${BASE_URL}/api/feedbacks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete feedback");
      setFeedbacks((prev) => prev.filter((f) => f._id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-4 sm:p-6">
      <div className="mx-auto max-w-7xl rounded-xl bg-white p-5 shadow-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1f8f5f]">Manage Feedbacks</h1>
            <p className="mt-1 text-sm text-gray-600">
              Review and moderate user feedbacks. Items marked as "Accepted" will appear on the home page.
            </p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, content, status..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none sm:w-80 focus:ring-2 focus:ring-[#1f8f5f]"
          />
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <p className="mt-5 text-gray-600">Loading feedbacks...</p>
        ) : filteredFeedbacks.length === 0 ? (
          <p className="mt-5 text-gray-600">No feedbacks found.</p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full border-collapse text-sm text-left">
              <thead>
                <tr className="bg-[#f0f8f3] text-gray-700">
                  <th className="px-4 py-3 font-semibold">User</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="px-4 py-3 font-semibold">Feedback</th>
                  <th className="px-4 py-3 font-semibold">Rating</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedbacks.map((f) => (
                  <tr key={f._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 font-medium text-gray-800">{f.name}</td>
                    <td className="px-4 py-4 text-gray-600">{f.location}</td>
                    <td className="px-4 py-4 max-w-xs text-gray-700 italic">"{f.feedback}"</td>
                    <td className="px-4 py-4">{"⭐".repeat(f.rating)}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${f.status === "accepted" ? "bg-green-100 text-green-700" :
                          f.status === "rejected" ? "bg-red-100 text-red-700" :
                            "bg-yellow-100 text-yellow-700"
                        }`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        {f.status !== "accepted" && (
                          <button
                            onClick={() => handleStatusUpdate(f._id, "accepted")}
                            disabled={updatingId === f._id}
                            className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors text-xs font-semibold disabled:opacity-50"
                          >
                            Accept
                          </button>
                        )}
                        {f.status !== "rejected" && (
                          <button
                            onClick={() => handleStatusUpdate(f._id, "rejected")}
                            disabled={updatingId === f._id}
                            className="bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors text-xs font-semibold disabled:opacity-50"
                          >
                            Reject
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(f._id)}
                          disabled={updatingId === f._id}
                          className="bg-gray-800 text-white px-3 py-1.5 rounded-lg hover:bg-black transition-colors text-xs font-semibold disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageFeedbacks;
