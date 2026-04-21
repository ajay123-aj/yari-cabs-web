"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** After the last scroll-down movement, wait this long then hide the second header. */
const SCROLL_DOWN_HIDE_MS = 260;

/** After the last scroll-up movement, wait this long then show the second header. */
const SCROLL_UP_SHOW_MS = 150;

/** Ignore movement smaller than this (px) so the bar doesn’t react to noise. */
const MIN_SCROLL_DELTA_PX = 10;

/**
 * When scroll is within this distance from the top (px), the second header stays visible
 * and scroll-down does not schedule a hide.
 */
const TOP_STICKY_SHOW_PX = 56;

/**
 * After show/hide, ignore scroll-driven timers briefly so header height changes
 * don’t immediately flip the section (reduces blink).
 */
const AFTER_TOGGLE_SUPPRESS_MS = 520;

const TRANSITION_CLASS =
  "transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:duration-150 motion-reduce:ease-linear";

export function MobileNavReveal({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const visibleRef = useRef(true);
  const lastScrollY = useRef(0);
  const hideTimer = useRef<number | null>(null);
  const showTimer = useRef<number | null>(null);
  const suppressUntil = useRef(0);

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimer.current != null) {
        window.clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    };

    const clearShowTimer = () => {
      if (showTimer.current != null) {
        window.clearTimeout(showTimer.current);
        showTimer.current = null;
      }
    };

    const clearAllTimers = () => {
      clearHideTimer();
      clearShowTimer();
    };

    const commitVisible = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      suppressUntil.current = Date.now() + AFTER_TOGGLE_SUPPRESS_MS;
      setVisible(next);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const suppressed = Date.now() < suppressUntil.current;

      if (suppressed) {
        lastScrollY.current = y;
        return;
      }

      if (y <= TOP_STICKY_SHOW_PX) {
        clearAllTimers();
        lastScrollY.current = y;
        commitVisible(true);
        return;
      }

      const prevY = lastScrollY.current;
      const delta = y - prevY;
      lastScrollY.current = y;

      if (Math.abs(delta) < MIN_SCROLL_DELTA_PX) {
        return;
      }

      if (delta > 0) {
        clearShowTimer();
        clearHideTimer();
        hideTimer.current = window.setTimeout(() => {
          hideTimer.current = null;
          if (Date.now() < suppressUntil.current) return;
          if (window.scrollY <= TOP_STICKY_SHOW_PX) return;
          commitVisible(false);
        }, SCROLL_DOWN_HIDE_MS);
      } else {
        clearHideTimer();
        clearShowTimer();
        showTimer.current = window.setTimeout(() => {
          showTimer.current = null;
          if (Date.now() < suppressUntil.current) return;
          commitVisible(true);
        }, SCROLL_UP_SHOW_MS);
      }
    };

    lastScrollY.current = window.scrollY;
    if (window.scrollY <= TOP_STICKY_SHOW_PX) {
      visibleRef.current = true;
      setVisible(true);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearAllTimers();
    };
  }, []);

  return (
    <div
      className={cn(
        "md:hidden grid shrink-0 overflow-hidden",
        TRANSITION_CLASS,
        visible ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
      aria-hidden={!visible}
    >
      <div className={cn("min-h-0 overflow-hidden", !visible && "pointer-events-none")}>
        {children}
      </div>
    </div>
  );
}
