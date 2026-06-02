import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaBell, FaBars, FaTimes } from "react-icons/fa";
import { logout } from "../../redux/authSlice";
import { BASE_URL } from "../../constants/urls";
import { connectSocket } from "../../utils/socketClient";

const AdminHeader = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.admin?.token || "");
  const role = useSelector((state) => state.auth.admin?.role || "");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadFeedbackCount, setUnreadFeedbackCount] = useState(0);
  const [unreadContactCount, setUnreadContactCount] = useState(0);
  const [unreadOrderCount, setUnreadOrderCount] = useState(0);
  const [unreadSoilTestCount, setUnreadSoilTestCount] = useState(0);
  const [unreadUserCount, setUnreadUserCount] = useState(0);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleLogoutClick = () => setShowLogoutConfirm(true);

  const confirmLogout = () => {
    dispatch(logout());
    setShowLogoutConfirm(false);
    navigate("/login");
  };

  const cancelLogout = () => setShowLogoutConfirm(false);

  useEffect(() => {
    if (!token || role !== "admin") {
      setUnreadCount(0);
      setUnreadFeedbackCount(0);
      setUnreadContactCount(0);
      setUnreadOrderCount(0);
      setUnreadSoilTestCount(0);
      setUnreadUserCount(0);
      return undefined;
    }

    let active = true;
    const fetchUnreadCounts = async () => {
      try {
        const fetchCount = async (type) => {
          const url = type
            ? `${BASE_URL}/api/notifications?unreadOnly=true&type=${type}&limit=1`
            : `${BASE_URL}/api/notifications?unreadOnly=true&limit=1`;

          const res = await fetch(url, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            credentials: "include",
          });

          if (!res.ok) return 0;

          const data = await res.json();
          return Number(data.unreadCount) || 0;
        };

        const [total, feedback, contact, order, soil, user] = await Promise.all([
          fetchCount(),
          fetchCount("feedback"),
          fetchCount("contact"),
          fetchCount("order"),
          fetchCount("soil-test"),
          fetchCount("user"),
        ]);

        if (active) {
          setUnreadCount(total);
          setUnreadFeedbackCount(feedback);
          setUnreadContactCount(contact);
          setUnreadOrderCount(order);
          setUnreadSoilTestCount(soil);
          setUnreadUserCount(user);
        }
      } catch {
        // ignore header count errors
      }
    };

    fetchUnreadCounts();

    const socket = connectSocket(token);
    const onNewNotification = (payload) => {
      if (!payload || payload.targetRole !== "admin") return;
      setUnreadCount((prev) => prev + 1);
      switch (payload.type) {
        case "feedback": setUnreadFeedbackCount((prev) => prev + 1); break;
        case "contact": setUnreadContactCount((prev) => prev + 1); break;
        case "order": setUnreadOrderCount((prev) => prev + 1); break;
        case "soil-test": setUnreadSoilTestCount((prev) => prev + 1); break;
        case "user": setUnreadUserCount((prev) => prev + 1); break;
        default: break;
      }
    };

    socket?.on("notification:new", onNewNotification);

    return () => {
      active = false;
      socket?.off("notification:new", onNewNotification);
    };
  }, [token, role]);

  useEffect(() => {
    const handleUnreadCountUpdate = (event) => {
      if (event?.detail?.role !== "admin") return;
      setUnreadCount(Number(event.detail.count) || 0);
    };

    window.addEventListener("notifications:unread-count", handleUnreadCountUpdate);

    const handleFeedbackRead = () => setUnreadFeedbackCount(0);
    const handleContactRead = () => setUnreadContactCount(0);
    const handleOrderRead = () => setUnreadOrderCount(0);
    const handleSoilRead = () => setUnreadSoilTestCount(0);
    const handleUserRead = () => setUnreadUserCount(0);

    window.addEventListener("notifications:feedback-read", handleFeedbackRead);
    window.addEventListener("notifications:contact-read", handleContactRead);
    window.addEventListener("notifications:order-read", handleOrderRead);
    window.addEventListener("notifications:soil-read", handleSoilRead);
    window.addEventListener("notifications:user-read", handleUserRead);

    return () => {
      window.removeEventListener("notifications:unread-count", handleUnreadCountUpdate);
      window.removeEventListener("notifications:feedback-read", handleFeedbackRead);
      window.removeEventListener("notifications:contact-read", handleContactRead);
      window.removeEventListener("notifications:order-read", handleOrderRead);
      window.removeEventListener("notifications:soil-read", handleSoilRead);
      window.removeEventListener("notifications:user-read", handleUserRead);
    };
  }, []);

  return (
    <>
      <header className="shadow-md bg-gray-100 top-0 left-0 w-full fixed z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center flex-shrink-0 text-xl font-bold text-green-700 mr-12">
              <Link to="/admin" onClick={handleLinkClick}>
                Admin Panel
              </Link>
            </div>

            <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center text-[15px] font-medium text-center">
              <Link
                to="/admin/contact"
                onClick={handleLinkClick}
                className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/admin/contact" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Contact Messages
                {unreadContactCount > 0 && (
                  <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md border-2 border-white">
                    {unreadContactCount > 9 ? "9+" : unreadContactCount}
                  </span>
                )}
              </Link>
              <Link
                to="/admin/blogs"
                onClick={handleLinkClick}
                className={`hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/admin/blogs" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Manage Blogs
              </Link>
              <Link
                to="/admin/products"
                onClick={handleLinkClick}
                className={`hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/admin/products" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Manage Products
              </Link>
              <Link
                to="/admin/users"
                onClick={handleLinkClick}
                className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/admin/users" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Manage Users
                {unreadUserCount > 0 && (
                  <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md border-2 border-white">
                    {unreadUserCount > 9 ? "9+" : unreadUserCount}
                  </span>
                )}
              </Link>
              <Link
                to="/admin/orders"
                onClick={handleLinkClick}
                className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/admin/orders" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Manage Orders
                {unreadOrderCount > 0 && (
                  <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md border-2 border-white">
                    {unreadOrderCount > 9 ? "9+" : unreadOrderCount}
                  </span>
                )}
              </Link>
              <Link
                to="/admin/soil-testing"
                onClick={handleLinkClick}
                className={`relative flex items-center hover:text-green-600 transition ${location.pathname === "/admin/soil-testing"
                  ? "text-green-700 font-semibold"
                  : ""
                  }`}
              >
                SoilTesting
                {unreadSoilTestCount > 0 && (
                  <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md border-2 border-white">
                    {unreadSoilTestCount > 9 ? "9+" : unreadSoilTestCount}
                  </span>
                )}
              </Link>
              <Link
                to="/admin/feedbacks"
                onClick={handleLinkClick}
                className={`relative flex items-center hover:text-green-600 transition ${location.pathname === "/admin/feedbacks" ? "text-green-700 font-semibold" : ""
                  }`}
              >
                Feedbacks
                {unreadFeedbackCount > 0 && (
                  <span className="absolute -top-2 -right-4 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md border-2 border-white">
                    {unreadFeedbackCount > 9 ? "9+" : unreadFeedbackCount}
                  </span>
                )}
              </Link>
              <Link
                to="/admin/notifications"
                onClick={handleLinkClick}
                title="Notifications"
                className={`relative rounded-full p-2 transition ${location.pathname === "/admin/notifications"
                  ? "bg-green-100 text-green-700"
                  : "text-gray-700 hover:bg-green-50 hover:text-green-700"
                  }`}
              >
                <FaBell className="text-lg" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogoutClick}
                className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </nav>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-2xl focus:outline-none text-green-700"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-100 shadow-md divide-y divide-gray-300">
            <Link to="/admin" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Dashboard
            </Link>
            <Link to="/admin/contact" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Contact Messages
            </Link>
            <Link to="/admin/blogs" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Manage Blogs
            </Link>
            <Link to="/admin/products" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Manage Products
            </Link>
            <Link to="/admin/users" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Manage Users
            </Link>
            <Link to="/admin/orders" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Manage Orders
            </Link>
            <Link to="/admin/soil-testing" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Soil Testing
            </Link>
            <Link to="/admin/notifications" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Notifications
            </Link>
            <Link to="/admin/feedbacks" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-green-50 hover:text-green-700">
              Feedbacks
            </Link>
            <button onClick={handleLogoutClick} className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-100">
              Logout
            </button>
          </div>
        )}
      </header>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-opacity-30 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm transform transition-all scale-100">
            <h2 className="text-2xl font-bold mb-3 text-gray-800">Confirm Logout</h2>
            <p className="mb-8 text-gray-600">Are you sure you want to log out?</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={cancelLogout}
                className="px-6 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="px-6 py-2.5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/30"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminHeader;
