import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export default function RequireAuth({ roles, children }) {
  const { me, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!me) return <Navigate to="/login" replace />;

  if (roles && roles.length && !roles.includes(me.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
