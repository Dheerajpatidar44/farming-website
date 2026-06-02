import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const filterOptions = [
  { label: "All time", value: "all" },
  { label: "Last 1 month", value: "1m" },
  { label: "Last 2 months", value: "2m" },
  { label: "Last 3 months", value: "3m" },
  { label: "Last 6 months", value: "6m" },
  { label: "Last 1 year", value: "1y" },
];

const getStartDate = (filter) => {
  const now = new Date();
  switch (filter) {
    case "1m":
      return new Date(now.setMonth(now.getMonth() - 1));
    case "2m":
      return new Date(now.setMonth(now.getMonth() - 2));
    case "3m":
      return new Date(now.setMonth(now.getMonth() - 3));
    case "6m":
      return new Date(now.setMonth(now.getMonth() - 6));
    case "1y":
      return new Date(now.setFullYear(now.getFullYear() - 1));
    case "all":
    default:
      return null;
  }
};

const convertToCSV = (data) => {
  const headers = ["Name", "Email", "Mobile", "Message", "Date"];
  const rows = data.map((item) => [
    item.name,
    item.email,
    item.mobile || "",
    item.message.replace(/(\r\n|\n|\r)/gm, " "),
    new Date(item.createdAt).toLocaleString(),
  ]);
  const csvContent = [headers, ...rows]
    .map((e) => e.map((v) => `"${v}"`).join(","))
    .join("\n");
  return csvContent;
};

const downloadCSV = (csvContent, filename = "contacts.csv") => {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const ContactMessages = () => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const token = useSelector((state) => state.auth.admin?.token || "");

  useEffect(() => {
    const markRead = async () => {
      if (!token) return;
      try {
        await fetch(`${BASE_URL}/api/notifications/read-type/contact`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        window.dispatchEvent(new CustomEvent("notifications:contact-read"));
      } catch (err) {
        console.error("Failed to clear contact notifications", err);
      }
    };
    markRead();
  }, [token]);

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    applyFilterAndSearch();
  }, [contacts, filter, search]);

  const fetchContacts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/contact`);
      const data = await res.json();
      // Sort by newest first (descending)
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setContacts(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching contacts", err);
      setLoading(false);
    }
  };

  const applyFilterAndSearch = () => {
    let filtered = contacts;

    // Date filter
    if (filter !== "all") {
      const startDate = getStartDate(filter);
      filtered = filtered.filter((msg) => new Date(msg.createdAt) >= startDate);
    }

    // Search filter (name, email, mobile)
    if (search.trim() !== "") {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(
        (msg) =>
          (msg.name && msg.name.toLowerCase().includes(lowerSearch)) ||
          (msg.email && msg.email.toLowerCase().includes(lowerSearch)) ||
          (msg.mobile && msg.mobile.toLowerCase().includes(lowerSearch)),
      );
    }

    setFilteredContacts(filtered);
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleDownload = () => {
    const csv = convertToCSV(filteredContacts);
    downloadCSV(csv);
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-xl font-semibold text-[#1f8f5f]">
              Contact Messages
            </h1>
            <p className="text-sm text-gray-500">
              View and manage all contact messages
            </p>
          </div>

          {/* Filter, Search and Download controls */}
          <div className="flex flex-col sm:flex-row justify-between mb-4 gap-3">
            <select
              value={filter}
              onChange={handleFilterChange}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm w-35 focus:ring-2 focus:ring-green-500 focus:outline-none"
              aria-label="Filter messages by date"
            >
              {filterOptions.map(({ label, value }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by name, email or phone..."
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm w-64 focus:ring-2 focus:ring-green-500 focus:outline-none"
              aria-label="Search messages"
            />

            <button
              onClick={handleDownload}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
              disabled={filteredContacts.length === 0}
            >
              Download CSV
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : filteredContacts.length === 0 ? (
          <p>No messages found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-green-100 text-green-900 font-semibold text-sm uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Mobile</th>
                  <th className="px-4 py-3 font-semibold">Message</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map((msg) => (
                  <tr
                    key={msg._id}
                    className=" even:bg-gray-100 hover:bg-green-50 transition"
                  >
                    <td className="px-4 py-4 font-medium text-gray-800">
                      {msg.name}
                    </td>
                    <td className="px-4 py-4 text-gray-600">{msg.email}</td>
                    <td className="px-4 py-4 text-gray-600">
                      {msg.mobile || "-"}
                    </td>
                    <td className="px-4 py-4 text-gray-600">{msg.message}</td>
                    <td className="px-4 py-4 text-gray-600">
                      {new Date(msg.createdAt).toLocaleString()}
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

export default ContactMessages;
