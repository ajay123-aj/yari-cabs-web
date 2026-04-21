import type { ReactNode } from "react";
import { HomeOnlyMobileNav } from "@/components/layout/home-only-mobile-nav";
import { MobileNavBar, SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-full flex-col">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[var(--color-canvas)]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.55]"
        style={{
          background: `
            radial-gradient(ellipse 90% 60% at 10% -20%, rgba(255, 107, 33, 0.12), transparent 50%),
            radial-gradient(ellipse 70% 50% at 100% 30%, rgba(201, 168, 106, 0.08), transparent 45%),
            radial-gradient(ellipse 60% 40% at 50% 100%, rgba(99, 102, 241, 0.06), transparent 40%)
          `,
        }}
        aria-hidden
      />
      <div className="glass-header sticky top-0 z-50 border-b border-[var(--color-border)] shadow-[0_1px_0_rgba(255,255,255,0.04)]">
        <SiteHeader />
        <HomeOnlyMobileNav>
          <MobileNavBar />
        </HomeOnlyMobileNav>
      </div>
      <div className="relative flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </div>
  );
}
