import type { ReactNode } from "react";

import { InstagramShell } from "./shared";

export function Layout({ children }: { children: ReactNode }) {
  return <InstagramShell>{children}</InstagramShell>;
}

export default Layout;
