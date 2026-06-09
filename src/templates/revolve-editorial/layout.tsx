import type { ReactNode } from "react";

import { RevolveShell } from "./shared";

export function Layout({ children }: { children: ReactNode }) {
  return <RevolveShell>{children}</RevolveShell>;
}

export default Layout;
