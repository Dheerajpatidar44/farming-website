import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { BASE_URL } from "../../constants/urls";

const AdminSoilRequests = () => {
  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const token = useSelector((state) => state.auth.admin?.token || "");
  const navigate = useNavigate();

  useEffect(() => {
    const markRead = async () => {
      if (!token) return;
      try {
        await fetch(`${BASE_URL}/api/notifications/read-type/soil-test`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        window.dispatchEvent(new CustomEvent("notifications:soil-read"));
      } catch (err) {
        console.error("Failed to clear soil notifications", err);
      }
    };
    markRead();
  }, [token]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/soil-testing`);
      if (!res.ok) throw new Error("Failed to fetch requests");
      const data = await res.json();

      // Sort by newest first
      const sorted = data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );

      setRequests(sorted);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load soil testing requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Filter logic
  const filteredRequests = requests.filter(
    (req) =>
      req.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.phone?.includes(searchTerm) ||
      req.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.district?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.soilType?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Download CSV
  const downloadCSV = () => {
    const header = [
      "Name",
      "Phone",
      "Email",
      "Village",
      "District",
      "Pincode",
      "Soil Type",
      "Description",
      "Submitted At",
    ];
    const rows = filteredRequests.map((req) => [
      req.name,
      req.phone,
      req.email || "-",
      req.village,
      req.district,
      req.pincode || "-",
      req.soilType,
      new Date(req.createdAt).toLocaleString(),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "soil_testing_requests.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`${BASE_URL}/api/soil-testing/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({ status }),
      });

      setRequests((prev) =>
        prev.map((req) => (req._id === id ? { ...req, status } : req)),
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/soil-testing/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete");

      setRequests((prev) => prev.filter((req) => req._id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete request");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-xl font-semibold text-[#1f8f5f]">
              Soil Testing Requests
            </h1>
            <p className="text-sm text-gray-500">
              View and manage all soil testing requests submitted by users.
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search by name, phone, village, district..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm w-64 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <button
              onClick={downloadCSV}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
            >
              Download CSV
            </button>
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <svg
              className="animate-spin h-10 w-10 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          </div>
        ) : filteredRequests.length === 0 ? (
          <p className="text-gray-600 text-center mt-10">
            No matching soil testing requests found.
          </p>
        ) : (
          //
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              {/* HEADER */}
              <thead className="bg-green-100 text-green-900 font-semibold text-sm uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Village</th>
                  <th className="px-4 py-3 font-semibold">District</th>
                  <th className="px-4 py-3 font-semibold">Soil Type</th>
                  <th className="px-4 py-3 font-semibold">Description</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {filteredRequests.map((req) => {
                  const currentStatus = req.status || "pending";

                  return (
                    <tr
                      key={req._id}
                      className=" even:bg-gray-100 hover:bg-green-50 transition"
                    >
                      <td className="px-4 py-4 font-medium text-gray-800">
                        {req.name}
                      </td>

                      <td className="px-4 py-4 text-gray-600">{req.phone}</td>

                      <td className="px-4 py-4 text-gray-600">
                        {req.email || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {req.village || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {req.district || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {req.soilType || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-500 max-w-xs truncate">
                        {req.description || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-500 text-xs">
                        {new Date(req.createdAt).toLocaleString()}
                      </td>

                      {/* STATUS */}
                      <td className="px-4 py-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${currentStatus === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : currentStatus === "working"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                            }`}
                        >
                          {currentStatus}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          {/* <button
                                onClick={() =>
                                  handleStatusChange(req._id, "pending")
                                }
                                className="rounded-md bg-yellow-500 px-3 py-1.5 text-sm text-white hover:bg-yellow-600"
                              >
                                Pending
                              </button> */}

                          <button
                            onClick={() => {
                              handleStatusChange(req._id, "working");
                              navigate(`/admin/soil-testing/${req._id}`);
                            }}
                            className="px-3 py-1.5 text-xs font-medium rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100"
                          >
                            View
                          </button>

                          {currentStatus === "done" ? (
                            <button
                              onClick={() => handleClose(req._id)}
                              className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-500 text-white hover:bg-red-600 shadow-sm"
                            >
                              Close
                            </button>
                          ) : (
                            <button
                              onClick={() => handleStatusChange(req._id, "done")}
                              className="px-3 py-1.5 text-xs font-medium rounded-md bg-green-600 text-white hover:bg-green-700 shadow-sm"
                            >
                              Done
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSoilRequests;
