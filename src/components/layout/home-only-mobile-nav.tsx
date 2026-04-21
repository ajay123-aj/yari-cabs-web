"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MobileNavReveal } from "@/components/layout/mobile-nav-reveal";

/**
 * Mobile pill nav + scroll behavior only on the marketing home route.
 * Hidden on auth and all other pages so chrome stays minimal.
 */
export function HomeOnlyMobileNav({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname !== "/") {
    return null;
  }
  return <MobileNavReveal>{children}</MobileNavReveal>;
}
