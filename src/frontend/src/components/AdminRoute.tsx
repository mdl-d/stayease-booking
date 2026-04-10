import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

interface AdminRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

export function AdminRoute({
  children,
  redirectTo = "/admin/login",
}: AdminRouteProps) {
  const { currentUser, isAdmin, isLoading } = useAuth();

  if (isLoading) return null;

  if (!currentUser || !isAdmin) {
    return <Navigate to={redirectTo} />;
  }

  return <>{children}</>;
}
