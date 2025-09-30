// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../constants/permissions";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredPermission }) => {
  const { user, token } = useAuth();

  console.log("user : ", user );

  

  if (!token || !user) return <Navigate to="/" replace />;

  console.log(children)

  console.log(requiredPermission && !rolePermissions[user.role].includes(requiredPermission));

  if (requiredPermission && !rolePermissions[user.role].includes(requiredPermission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
