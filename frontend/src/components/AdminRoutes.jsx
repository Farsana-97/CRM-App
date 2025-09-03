import React from "react";
import { Navigate } from "react-router-dom";

export const AdminRoutes = ({ children }) => {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  if (!isAdmin) {
    return <Navigate to={"/home"} replace />;
  }
  return children;
};
