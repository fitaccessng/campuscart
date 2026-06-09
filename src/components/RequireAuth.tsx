import type { ReactNode } from "react";

import { Navigate, useLocation } from "react-router-dom";

import { useAuthStore } from "../store/auth";

type RequireAuthProps = {
  children: ReactNode;
  redirectTo?: string;
};

export function RequireAuth({ children, redirectTo = "/login" }: RequireAuthProps) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const location = useLocation();

  if (!accessToken) {
    return <Navigate to={redirectTo} replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  return <>{children}</>;
}
