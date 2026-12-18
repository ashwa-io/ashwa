import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Fades a block up as it scrolls into view. Pure CSS (`.reveal` in globals.css): no script, and visible by default where the browser cannot do it. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
