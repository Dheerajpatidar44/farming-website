import React from "react";
import { useLocation } from "react-router-dom";
import AdminHeader from "../admin/AdminHeader";
import PublicHeader from "./PublicHeader";

const Header = ({ user }) => {
  const location = useLocation();
  const isAdminPanelView = location.pathname.startsWith("/admin");
  const isAdmin = user?.role === "admin";

  if (isAdmin && isAdminPanelView) {
    return <AdminHeader />;
  }

  return <PublicHeader isAdmin={isAdmin} user={user} />;
};

export default Header;
