import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const formatDate = (value) => {
  if (!value) return "-";
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ManageOrders = () => {
  const token = useSelector((state) => state.auth.admin?.token || "");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const markRead = async () => {
      if (!token) return;
      try {
        await fetch(`${BASE_URL}/api/notifications/read-type/order`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        window.dispatchEvent(new CustomEvent("notifications:order-read"));
      } catch (err) {
        console.error("Failed to clear order notifications", err);
      }
    };
    markRead();
  }, [token]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) {
        setError("Admin token missing. Login again.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}/api/payment/orders`, {
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }
        setOrders(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        setError(err.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${BASE_URL}/api/payment/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      // Update local state to reflect change immediately
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.orderId === orderId ? { ...order, trackingStatus: newStatus } : order
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Processing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Shipped":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "Out for Delivery":
        return "bg-cyan-100 text-cyan-700 border-cyan-200";
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <main className="min-h-screen bg-[#f6fbf8] px-4 py-8 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-green-100">
          <h1 className="text-2xl font-bold text-gray-900">Manage Orders</h1>
          <p className="text-sm text-gray-600 mt-1">
            User checkout details and order records
          </p>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm border border-gray-100 overflow-x-auto">
          {loading ? (
            <p className="text-center text-gray-600 py-8">Loading orders...</p>
          ) : error ? (
            <p className="text-center text-red-600 py-8">{error}</p>
          ) : orders.length === 0 ? (
            <p className="text-center text-gray-600 py-8">No orders found.</p>
          ) : (
            <table className="w-full min-w-[1050px] text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200 text-gray-700">
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Order ID</th>
                  <th className="py-3 px-3">Payment Status</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Address</th>
                  <th className="py-3 px-3">Items</th>
                  <th className="py-3 px-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-100 align-top">
                    <td className="py-3 px-3 text-gray-700 whitespace-nowrap">{formatDate(order.createdAt)}</td>
                    <td className="py-3 px-3 text-gray-700 font-mono text-xs">{order.orderId || "-"}</td>
                    <td className="py-3 px-3">
                      {/* Only Payment Status here */}
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border ${order.status === "success"
                            ? "bg-green-50 text-green-700 border-green-100"
                            : order.status === "failed"
                              ? "bg-red-50 text-red-700 border-red-100"
                              : "bg-yellow-50 text-yellow-700 border-yellow-100"
                          }`}
                      >
                        {order.status || "pending"}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-gray-900 font-bold">
                      Rs. {Number(order.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 px-3 text-gray-700">
                      <div className="font-bold text-gray-900">{order.customerDetails?.name || "-"}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{order.customerDetails?.mobile || "-"}</div>
                    </td>
                    <td className="py-3 px-3 text-gray-700 text-xs leading-relaxed max-w-[200px]">
                      <div>{order.customerDetails?.addressLine1 || "-"}</div>
                      <div className="mt-0.5">
                        {[order.customerDetails?.city, order.customerDetails?.state, order.customerDetails?.pincode]
                          .filter(Boolean)
                          .join(", ")}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-gray-700 text-xs">
                      {Array.isArray(order.items) && order.items.length > 0 ? (
                        <ul className="space-y-1.5">
                          {order.items.slice(0, 3).map((item, idx) => (
                            <li key={`${order._id}-${idx}`} className="flex gap-1">
                              <span className="text-[#31885E] font-bold">×{item.quantity}</span>
                              <span className="truncate max-w-[120px]">{item.name}</span>
                            </li>
                          ))}
                          {order.items.length > 3 ? <li className="text-gray-400 italic">+{order.items.length - 3} more items</li> : null}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-col gap-2 min-w-[140px]">
                        {/* Tracking Status Pill sits ABOVE the dropdown in the Action column */}
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border text-center ${getStatusColor(order.trackingStatus || "Pending")}`}
                        >
                          {order.trackingStatus || "Pending"}
                        </span>

                        <div className="relative group">
                          <select
                            value={order.trackingStatus || "Pending"}
                            onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:ring-2 focus:ring-[#31885E]/20 focus:border-[#31885E] cursor-pointer appearance-none transition-all hover:bg-gray-50"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-gray-600">
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                             </svg>
                          </div>
                        </div>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>

  );
};

export default ManageOrders;
