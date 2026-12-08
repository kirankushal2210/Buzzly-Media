"use client";

import { useEffect, useLayoutEffect } from "react";
import { settleFreshPage } from "@/lib/scroll";

// Module-level: false for the first page a visitor loads, true after any client navigation.
let hasMounted = false;

/**
 * Re-mounts on every navigation. The first page renders fully visible (so
 * crawlers, previews and slow devices never see a blank frame); later client
 * navigations fade in. Reduced motion disables the fade in react-sections.css.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasMounted;
  useEffect(() => { hasMounted = true; }, []);
  // A page opened by <Link> starts at its top (or #anchor) before it is painted.
  useLayoutEffect(() => { settleFreshPage(); }, []);
  return <div className={animate ? "page-transition" : undefined}>{children}</div>;
}
