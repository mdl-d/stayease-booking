import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  redirectTo = "/login",
}: ProtectedRouteProps) {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) return null;

  if (!currentUser) {
    return <Navigate to={redirectTo} />;
  }

  return <>{children}</>;
}
