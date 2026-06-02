import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Provider, useSelector } from "react-redux";
import { store } from "./redux/store";
import { ToastContainer } from "react-toastify";

import ProtectedRoute from "./component/admin/ProtectedRoute";
import HeaderTopBar from "./component/user/HeaderTopBar";
import ScrollToTopButton from "./component/user/ScrollToTopButton";
import ScrollToTop from "./utils/ScrollToTop";
import Footer from "./component/user/Footer";

import Header from "./component/user/Header";

import Home from "./pages/Home";
import About from "./pages/UserPages/About";
import Contact from "./pages/UserPages/Contact";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import CookiePolicy from "./pages/CookiePolicy";
import BlogList from "./pages/UserPages/BlogList";
import BlogDetails from "./pages/UserPages/BlogDetails";
import ProductList from "./pages/UserPages/ProductList";
import SoilTestingForm from "./pages/UserPages/SoilTestingForm";
import BookATest from "./pages/UserPages/BookATest";
import Services from "./pages/UserPages/Services";
import Feedback from "./pages/UserPages/Feedback";
import ContactMessages from "./pages/AdminPages/ContactMessages";
import AdminDashboard from "./pages/AdminPages/AdminDashboard";
import ManageBlogs from "./pages/AdminPages/ManageBlogs";
import ManageProducts from "./pages/AdminPages/ManageProducts";
import ManageUsers from "./pages/AdminPages/ManageUsers";
import ManageOrders from "./pages/AdminPages/ManageOrders";
import ManageFeedbacks from "./pages/AdminPages/ManageFeedbacks";

import Login from "./component/user/Login";
import AdminSoilRequests from "./pages/AdminPages/AdminSoilRequests";
import AdminNotifications from "./pages/AdminPages/AdminNotifications";
import UserNotifications from "./pages/UserPages/UserNotifications";
import UserProfile from "./pages/UserPages/UserProfile";
import Signup from "./component/user/Signup";
import ForgotPassword from "./component/user/ForgotPassword";
import AdminLogin from "./component/admin/AdminLogin";
import ProductDetails from "./pages/UserPages/ProductDetails";
import AddToCart from "./pages/UserPages/AddToCart";
import Checkout from "./pages/UserPages/Checkout";
import MyOrders from "./pages/UserPages/MyOrders";
import TrackOrder from "./pages/UserPages/TrackOrder";
import WishlistPage from "./pages/UserPages/WishlistPage";
import AdminSoilRequestDetail from "./pages/AdminPages/AdminSoilRequestDetail";

const AppLayout = ({ user }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* ❌ Admin me topbar & user header nahi */}
      {!isAdminRoute && <HeaderTopBar />}

      {/* ✅ Route based header */}
      <Header user={user} />

      <ToastContainer />

      <ScrollToTop />

      <ScrollToTopButton />

      <main className={isAdminRoute ? "pt-16" : "pt-[6.5rem]"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/seeds" element={<ProductList />} />
          <Route path="/seeds/details" element={<ProductDetails />} />
          <Route path="/seeds/:id" element={<ProductDetails />} />
          <Route path="/addtocart" element={<AddToCart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/services" element={<Services />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/soil-testing" element={<SoilTestingForm />} />
          <Route path="/book-a-test" element={<BookATest />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute requiredRole="user">
                <UserNotifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute requiredRole="user">
                <UserProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <ProtectedRoute requiredRole="user">
                <MyOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/track-order/:orderId"
            element={
              <ProtectedRoute requiredRole="user">
                <TrackOrder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute requiredRole="user">
                <WishlistPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/contact"
            element={
              <ProtectedRoute requiredRole="admin">
                <ContactMessages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/soil-testing"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminSoilRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/soil-testing/:id"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminSoilRequestDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminNotifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blogs"
            element={
              <ProtectedRoute requiredRole="admin">
                <ManageBlogs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute requiredRole="admin">
                <ManageProducts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute requiredRole="admin">
                <ManageUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute requiredRole="admin">
                <ManageOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/feedbacks"
            element={
              <ProtectedRoute requiredRole="admin">
                <ManageFeedbacks />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
    </>
  );
};

const AppContent = () => {
  const isAdminRoute = window.location.pathname.startsWith("/admin");
  const adminUser = useSelector((state) => state.auth.admin);
  const regularUser = useSelector((state) => state.auth.user);
  const user = isAdminRoute ? adminUser : regularUser;

  return (
    <>
      <Router>
        <AppLayout user={user} />
      </Router>
    </>
  );
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
