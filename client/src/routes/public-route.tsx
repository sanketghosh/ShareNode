// blocks logged in users

import { useAuthStore } from "@/store/use-auth-store";
import type { JSX } from "react";
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { initializeAuth } = useAuthStore();

  if (!initializeAuth) return null;

  if (isAuthenticated) {
    return <Navigate to={"/"} replace />;
  }

  return children;
};
