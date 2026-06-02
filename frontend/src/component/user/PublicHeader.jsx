import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBell, FaShoppingCart, FaBars, FaTimes, FaHeart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { fetchWishlist } from "../../redux/wishlistSlice";
import { BASE_URL } from "../../constants/urls";
import { connectSocket } from "../../utils/socketClient";

const PublicHeader = ({ isAdmin, user }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const notificationPath = isAdmin ? "/admin/notifications" : user ? "/notifications" : "/login";
  const token = user?.token || "";

  const dispatch = useDispatch();
  // Get total quantity from cart slice (safe check with ?.)
  const totalQuantity = useSelector((state) => state.cart?.totalQuantity || 0);
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);

  useEffect(() => {
    if (user && token) {
      dispatch(fetchWishlist());
    }
  }, [user, token, dispatch]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (!token || user?.role !== "user") {
      setUnreadCount(0);
      return undefined;
    }

    let active = true;
    const fetchUnreadCount = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/notifications?unreadOnly=true&limit=1`, {
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include"
        });
        const data = await res.json();
        if (!res.ok) return;
        if (active) {
          setUnreadCount(Number(data.unreadCount) || 0);
        }
      } catch {
        // ignore header count errors
      }
    };

    fetchUnreadCount();

    const socket = connectSocket(token);
    const onNewNotification = (payload) => {
      if (!payload || payload.targetRole !== "user") return;
      setUnreadCount((prev) => prev + 1);
    };

    socket?.on("notification:new", onNewNotification);

    return () => {
      active = false;
      socket?.off("notification:new", onNewNotification);
    };
  }, [token, user?.role]);

  return (
    <header className="shadow-md bg-white top-10 left-0 w-full fixed z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center flex-shrink-0">
            <Link to="/" onClick={handleLinkClick}>
              <img src="/images/hygenix-logo.png" alt="Hygenix CropCare Logo" className="h-18 w-auto object-contain" />
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8 items-center text-[16px] font-medium">
            <Link to="/" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/" ? "text-green-700 font-semibold" : ""
              }`}>
              Home
            </Link>
            <Link to="/seeds" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/seeds" ? "text-green-700 font-semibold" : ""
              }`}>Products</Link>
            <Link to="/soil-testing" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/soil-testing" ? "text-green-700 font-semibold" : ""
              }`}>Soil Testing</Link>
            <Link to="/about" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/about" ? "text-green-700 font-semibold" : ""
              }`}>About</Link>
            <Link to="/services" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/services" ? "text-green-700 font-semibold" : ""
              }`}>Services</Link>
            <Link to="/blogs" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/blogs" ? "text-green-700 font-semibold" : ""
              }`}>Blogs</Link>
            <Link to="/contact" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/contact" ? "text-green-700 font-semibold" : ""
              }`}>Contact</Link>
            <Link to="/feedback" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/feedback" ? "text-green-700 font-semibold" : ""
              }`}>Feedback</Link>
            {user?.role === "user" ? (
              <Link to="/profile" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/profile" ? "text-green-700 font-semibold" : ""
                }`}>Profile</Link>
            ) : (
              <Link to="/login" onClick={handleLinkClick} className={`relative flex items-center hover:text-green-600 transition whitespace-nowrap ${location.pathname === "/login" ? "text-green-700 font-semibold" : ""
                }`}>Login</Link>
            )}

            {/* Wishlist Icon */}
            <Link to="/wishlist" onClick={handleLinkClick} className="relative rounded-full p-2 text-[#31885E] transition hover:bg-[#f0fdf4]" title="My Wishlist">
              <FaHeart className="text-lg" />
              {user?.role === "user" && wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link to="/addtocart" onClick={handleLinkClick} className="relative rounded-full p-2 text-[#31885E] transition hover:bg-[#f0fdf4]">
              <FaShoppingCart className="text-lg" />
              {user?.role === "user" && totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                  {totalQuantity}
                </span>
              )}
            </Link>

            <Link
              to={notificationPath}
              onClick={handleLinkClick}
              title="Notifications"
              className="relative rounded-full p-2 text-[#31885E] transition hover:bg-[#f0fdf4]"
            >
              <FaBell className="text-lg" />
              {user?.role === "user" && unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold text-white">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </Link>
          </nav>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-2xl focus:outline-none text-[#31885E]" aria-label="Toggle menu">
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md divide-y divide-gray-200">
          <Link to="/" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Home</Link>
          <Link to="/seeds" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Products</Link>
          <Link to="/soil-testing" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Soil Testing</Link>
          <Link to="/about" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">About</Link>
          <Link to="/services" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Services</Link>
          <Link to="/wishlist" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">
            Wishlist {user?.role === "user" && wishlistItems.length > 0 ? `(${wishlistItems.length})` : ""}
          </Link>
          <Link to="/addtocart" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">
            Cart {user?.role === "user" && totalQuantity > 0 ? `(${totalQuantity})` : ""}
          </Link>
          <Link to={notificationPath} onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Notifications</Link>
          <Link to="/blogs" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Blogs</Link>
          <Link to="/contact" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Contact</Link>
          <Link to="/feedback" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Feedback</Link>
          {user?.role === "user" ? (
            <Link to="/profile" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Profile</Link>
          ) : (
            <Link to="/login" onClick={handleLinkClick} className="block px-4 py-3 hover:bg-[#f0fdf4] hover:text-[#31885E]">Login</Link>
          )}

        </div>
      )}
    </header>
  );
};

export default PublicHeader;
