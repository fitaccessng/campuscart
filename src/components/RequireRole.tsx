import type { ReactNode } from "react";

import { Navigate, useLocation } from "react-router-dom";

import { LoadingState } from "@/components";
import { useMe } from "@/features/auth/hooks";
import { useAuthStore } from "@/store/auth";

type RequireRoleProps = {
  children: ReactNode;
  allowedRoles: Array<string>;
  redirectTo?: string;
};

export function RequireRole({ children, allowedRoles, redirectTo = "/login" }: RequireRoleProps) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const location = useLocation();
  const { data: me, isLoading } = useMe();

  if (!accessToken) {
    return <Navigate to={redirectTo} replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  if (isLoading) {
    return <LoadingState message="Checking permissions..." />;
  }

  if (!me || !allowedRoles.includes(me.role)) {
    return <Navigate to={redirectTo} replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  return <>{children}</>;
}
