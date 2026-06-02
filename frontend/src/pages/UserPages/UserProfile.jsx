import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";
import { logout } from "../../redux/authSlice";
import { 
  FaUserCircle, 
  FaEnvelope, 
  FaPhone, 
  FaIdBadge, 
  FaSignOutAlt, 
  FaEdit, 
  FaCamera, 
  FaShoppingBag, 
  FaHistory, 
  FaBoxOpen,
  FaCheckCircle,
  FaClock,
  FaTimesCircle
} from "react-icons/fa";
import { clearCart } from "../../redux/addToCartSlice";
import { clearWishlist } from "../../redux/wishlistSlice";
import { motion, AnimatePresence } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UserProfile = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'orders'
  
  // Modal states
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Edit form state
  const [editForm, setEditForm] = useState({ name: "", mobile: "", email: "" });
  const [isUpdating, setIsUpdating] = useState(false);
  const [uploadingPic, setUploadingPic] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    if (!user?.token) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/auth/profile`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load profile");

      setProfile(data);
      setEditForm({
        name: data.name,
        mobile: data.mobile || "",
        email: data.email || "",
      });
    } catch (err) {
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const res = await fetch(`${BASE_URL}/api/payment/my-orders`, {
        headers: { Authorization: `Bearer ${user.token}` },
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) setOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "orders" && orders.length === 0) {
      fetchOrders();
    }
  }, [activeTab]);

  const handleLogout = async () => {
    try {
      if (user?.token) {
        await fetch(`${BASE_URL}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${user.token}` },
          credentials: "include",
        });
      }
    } catch {
      // Ignore
    } finally {
       dispatch(logout());
       dispatch(clearCart());
       dispatch(clearWishlist());
       navigate("/login");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setIsUpdating(true);
      const res = await fetch(`${BASE_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(editForm),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      setProfile(data);
      toast.success("Profile updated successfully!");
      setShowEditModal(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleProfilePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("folder", "/profiles");

    try {
      setUploadingPic(true);
      const res = await fetch(`${BASE_URL}/api/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${user.token}` },
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      // Update user profile with new pic URL
      const updateRes = await fetch(`${BASE_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        credentials: "include",
        body: JSON.stringify({ profilePic: data.url }),
      });

      if (updateRes.ok) {
        const updatedData = await updateRes.json();
        setProfile(updatedData);
        toast.success("Profile picture updated!");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploadingPic(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'success': return <FaCheckCircle className="text-green-500" />;
      case 'pending': return <FaClock className="text-yellow-500" />;
      case 'failed': return <FaTimesCircle className="text-red-500" />;
      default: return <FaClock className="text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fff8]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#31885E]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fff8]">
        <div className="text-red-600 bg-white p-6 rounded-xl shadow-lg border border-red-100 text-center">
          <p className="font-semibold mb-4">{error}</p>
          <button onClick={() => navigate('/login')} className="px-6 py-2 bg-[#31885E] text-white rounded-full hover:bg-[#26704c] transition">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Main Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100"
        >
          {/* Header Background */}
          <div className="h-24 sm:h-28 bg-gradient-to-br from-[#207d75] via-[#31885E] to-[#45a374] relative">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          </div>

          <div className="px-6 sm:px-10 pb-8">
            <div className="relative flex flex-col sm:flex-row items-center sm:items-end -mt-12 sm:-mt-14 mb-4 gap-4">
              {/* Avatar Section */}
              <div className="relative group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white bg-white shadow-2xl flex items-center justify-center overflow-hidden">
                  {profile?.profilePic ? (
                    <img src={profile.profilePic} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    <FaUserCircle className="w-full h-full text-gray-200" />
                  )}
                  {uploadingPic && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 p-2 bg-[#31885E] text-white rounded-full shadow-lg cursor-pointer hover:bg-[#26704c] hover:scale-110 transition duration-300">
                  <FaCamera size={14} />
                  <input type="file" className="hidden" accept="image/*" onChange={handleProfilePicUpload} disabled={uploadingPic} />
                </label>
              </div>

              {/* Name & Basic Info */}
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{profile?.name}</h1>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-green-50 text-[#31885E] text-[10px] font-bold rounded-full border border-green-100 uppercase tracking-wider">
                    <FaIdBadge size={8} /> {profile?.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-gray-50 text-gray-500 text-[10px] font-medium rounded-full border border-gray-100">
                    Joined {new Date(profile?.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                 <button
                  onClick={() => setShowEditModal(true)}
                  className="flex items-center gap-2 px-5 py-2 bg-gray-900 text-white font-bold rounded-full hover:bg-black transition duration-300 shadow-md text-sm"
                >
                  <FaEdit size={14} /> Edit
                </button>
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="p-2.5 bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition duration-300"
                  title="Sign Out"
                >
                  <FaSignOutAlt size={16} />
                </button>
              </div>
            </div>

            {/* Navigation / Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-1">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3 group hover:bg-white hover:shadow-md transition duration-300"
              >
                <div className="p-3 bg-white rounded-xl text-[#31885E] shadow-sm group-hover:scale-110 transition duration-300">
                  <FaEnvelope className="text-lg" />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-bold tracking-[1.5px] text-gray-400 mb-0.5">Email Address</p>
                  <p className="text-gray-900 font-bold text-sm truncate max-w-[180px] sm:max-w-none">{profile?.email}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3 group hover:bg-white hover:shadow-md transition duration-300"
              >
                <div className="p-3 bg-white rounded-xl text-[#31885E] shadow-sm group-hover:scale-110 transition duration-300">
                  <FaPhone className="text-lg" />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-bold tracking-[1.5px] text-gray-400 mb-0.5">Mobile Number</p>
                  <p className="text-gray-900 font-bold text-sm">{profile?.mobile || "Not Provided"}</p>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions / Navigation */}
            <div className="mt-3">
               <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => navigate('/my-orders')}
                className="w-full flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#207d75] to-[#31885E] text-white shadow-lg shadow-green-900/10 group overflow-hidden relative"
               >
                 <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <div className="flex items-center gap-3 relative z-10">
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                       <FaShoppingBag size={20} />
                    </div>
                    <div className="text-left">
                       <h3 className="text-lg font-bold">My Orders</h3>
                       <p className="text-xs text-green-50 font-medium opacity-80">Track and manage your past purchases</p>
                    </div>
                 </div>
                 <FaHistory className="text-white/30 group-hover:rotate-12 transition-transform duration-500" size={32} />
               </motion.button>
            </div>
          </div>
        </motion.div>
      </div>


      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-8">
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">Edit Profile</h3>
                    <button onClick={() => setShowEditModal(false)} className="text-gray-400 hover:text-gray-600">
                       <FaTimesCircle size={24} />
                    </button>
                 </div>
                 
                 <form onSubmit={handleUpdateProfile} className="space-y-5">
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-[#31885E]">Full Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#31885E]/20 focus:border-[#31885E] transition"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-[#31885E]">Gmail Address</label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#31885E]/20 focus:border-[#31885E] transition"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-[#31885E]">Mobile Number</label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={editForm.mobile}
                          onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#31885E]/20 focus:border-[#31885E] transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="w-full bg-[#31885E] text-white font-bold py-4 rounded-xl hover:bg-[#26704c] transition duration-300 shadow-xl shadow-green-900/10 flex items-center justify-center gap-2"
                    >
                      {isUpdating ? "Updating..." : "Save Changes"}
                    </button>
                 </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden"
            >
              <div className="p-10 text-center">
                <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-50 mb-6">
                  <FaSignOutAlt className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Come back soon!</h3>
                <p className="text-gray-500 mb-8 font-medium">
                  Are you sure you want to log out from Hygenix?
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition"
                  >
                    No, Stay
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex-1 px-4 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition shadow-lg shadow-red-500/30"
                  >
                    Yes, Out
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserProfile;
