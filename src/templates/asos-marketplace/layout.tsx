import type { ReactNode } from "react";

import { AsosShell } from "./shared";

export function Layout({ children }: { children: ReactNode }) {
  return <AsosShell>{children}</AsosShell>;
}

export default Layout;
