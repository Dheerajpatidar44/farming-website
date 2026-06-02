import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const ManageUsers = () => {
  const token = useSelector((state) => state.auth.admin?.token || "");

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const markRead = async () => {
      if (!token) return;
      try {
        await fetch(`${BASE_URL}/api/notifications/read-type/user`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        window.dispatchEvent(new CustomEvent("notifications:user-read"));
      } catch (err) {
        console.error("Failed to clear user notifications", err);
      }
    };
    markRead();
  }, [token]);

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchUsers = async () => {
    if (!token) {
      setError("Admin token missing. Login again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/users`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load users");
      setUsers(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return users;

    return users.filter((user) =>
      [user.name, user.email, user.mobile, user.role]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [users, search]);

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Delete this user permanently?");
    if (!confirmDelete) return;

    try {
      setError("");
      const res = await fetch(`${BASE_URL}/api/users/${id}`, {
        method: "DELETE",
        headers: authHeaders,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete user");

      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete user");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-4 sm:p-6">
      <div className="mx-auto max-w-7xl rounded-xl bg-white p-5 shadow-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1f8f5f]">Manage Users</h1>
            <p className="mt-1 text-sm text-gray-600">
              View all registered users and manage account removals.
            </p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, mobile, role..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none sm:w-80 focus:ring-2 focus:ring-[#1f8f5f]"
          />
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <p className="mt-5 text-gray-600">Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="mt-5 text-gray-600">No users found.</p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#f0f8f3] text-left text-gray-700">
                  <th className="px-3 py-2 font-semibold">Name</th>
                  <th className="px-3 py-2 font-semibold">Email</th>
                  <th className="px-3 py-2 font-semibold">Mobile</th>
                  <th className="px-3 py-2 font-semibold">Role</th>
                  <th className="px-3 py-2 font-semibold footer:px-3 py-2 font-semibold">Auth</th>
                  <th className="px-3 py-2 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="px-3 py-3 font-medium text-gray-900">{user.name}</td>
                    <td className="px-3 py-3 text-gray-600">{user.email}</td>
                    <td className="px-3 py-3 text-gray-600">{user.mobile || "-"}</td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-3 py-3 capitalize text-gray-500">{user.authProvider || "local"}</td>
                    <td className="px-3 py-3 text-center">
                      <button
                        onClick={() => deleteUser(user._id)}
                        className="rounded-md bg-red-50 px-3 py-1.5 text-red-600 font-semibold hover:bg-red-600 hover:text-white transition duration-200"
                        title="Delete User"
                      >
                        Delete
                      </button>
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

export default ManageUsers;
