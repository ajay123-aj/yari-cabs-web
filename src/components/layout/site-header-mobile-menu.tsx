"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

/** Panel slide open (ms). */
const PANEL_OPEN_MS = 400;

/** Panel slide + fade closed (ms). */
const PANEL_CLOSE_MS = 360;

/** Hamburger: three horizontal bars with fully rounded (pill) ends. */
function IconMenuHamburger({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <line x1="5" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
      <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
      <line x1="5" y1="17" x2="19" y2="17" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeaderMobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const panelMsOpen = `${PANEL_OPEN_MS}ms`;
  const panelMsClose = `${PANEL_CLOSE_MS}ms`;

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={cn(
          "relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-300 transition-colors duration-200",
          "hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hero-gold)]",
          open && "text-[var(--color-hero-gold)]",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <IconMenuHamburger className="h-6 w-6" />
      </button>

      {/* Dim page below header — fixed so it covers the viewport; no body scroll lock */}
      <div
        role="presentation"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[3.75rem] z-[50] cursor-default bg-black/60 backdrop-blur-[2px] sm:top-[4.25rem] md:hidden",
          "transition-[opacity] motion-reduce:transition-none",
          open
            ? `opacity-100 ease-out [transition-duration:${panelMsOpen}]`
            : `pointer-events-none opacity-0 ease-[cubic-bezier(0.4,0,0.2,1)] [transition-duration:${panelMsClose}]`,
        )}
        aria-hidden={!open}
        onClick={close}
      />

      {/* Sheet anchored under the header row — absolute so it moves with sticky chrome; page keeps scrolling */}
      <nav
        id={panelId}
        role="navigation"
        aria-label="Main"
        inert={!open}
        className={cn(
          "absolute left-0 right-0 top-full z-[55] max-h-[min(72vh,28rem)] origin-top transform-gpu overflow-y-auto border-b border-white/10 bg-[rgba(5,5,9,0.97)] px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] backface-hidden md:hidden",
          "transition-[opacity,transform] motion-reduce:transition-none",
          open
            ? `translate-y-0 opacity-100 ease-[cubic-bezier(0.22,1,0.36,1)] [transition-duration:${panelMsOpen}]`
            : `pointer-events-none -translate-y-full opacity-0 ease-[cubic-bezier(0.4,0,0.2,1)] [transition-duration:${panelMsClose}]`,
        )}
        aria-hidden={!open}
      >
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500">Navigate</p>
        <ul className="flex flex-col gap-0.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "block rounded-xl px-3 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition",
                  link.activeMatch === "fleet"
                    ? "bg-[var(--color-hero-gold)]/15 text-[var(--color-hero-gold)] ring-1 ring-[var(--color-hero-gold)]/35"
                    : "text-zinc-200 hover:bg-white/[0.06] hover:text-white",
                )}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
