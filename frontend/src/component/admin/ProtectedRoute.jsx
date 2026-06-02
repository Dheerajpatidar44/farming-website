import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, requiredRole }) => {
  // read from the correct slice based on who this route is for
  const adminUser = useSelector((state) => state.auth.admin);
  const regularUser = useSelector((state) => state.auth.user);

  const user = requiredRole === "admin" ? adminUser : regularUser;

  if (!user) {
    return <Navigate to={requiredRole === "admin" ? "/admin/login" : "/login"} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={requiredRole === "admin" ? "/admin/login" : "/login"} replace />;
  }

  return children;
};

export default ProtectedRoute;