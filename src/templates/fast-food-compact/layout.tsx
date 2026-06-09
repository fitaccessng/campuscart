import type { ReactNode } from "react";

import { FastFoodShell } from "./shared";

export function Layout({ children }: { children: ReactNode }) {
  return <FastFoodShell>{children}</FastFoodShell>;
}

export default Layout;
