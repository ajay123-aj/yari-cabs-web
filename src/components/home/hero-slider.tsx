"use client";

import Image from "next/image";
import Link from "next/link";
import type { TouchEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/config/hero-slides";
import { rentalsCatalog } from "@/config/site";
import { primaryCtaClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6500;

type HeroSliderProps = {
  slides: readonly HeroSlide[];
  trustChips?: readonly string[];
};

export function HeroSlider({ slides, trustChips = [] }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const scrollContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const len = slides.length;
  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + len) % len);
    },
    [len],
  );

  useEffect(() => {
    if (reducedMotion || paused || len <= 1) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % len);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [reducedMotion, paused, len]);

  /* Hero overlay uses overflow-y-auto on small viewports; without this, wheel events
   * stay on a non-scrolling (or edge-stuck) scrollport and the page does not scroll. */
  useEffect(() => {
    const el = scrollContentRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const canScrollY = scrollHeight > clientHeight + 1;
      const deltaY = e.deltaY;

      if (!canScrollY) {
        window.scrollBy({ top: deltaY, left: e.deltaX, behavior: "auto" });
        e.preventDefault();
        return;
      }

      if (deltaY < 0 && scrollTop <= 0) {
        window.scrollBy({ top: deltaY, left: e.deltaX, behavior: "auto" });
        e.preventDefault();
        return;
      }

      if (deltaY > 0 && scrollTop + clientHeight >= scrollHeight - 1) {
        window.scrollBy({ top: deltaY, left: e.deltaX, behavior: "auto" });
        e.preventDefault();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const active = slides[index]!;

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null) return;
    const end = e.changedTouches[0]?.clientX ?? start;
    const dx = end - start;
    if (dx < -48) go(1);
    else if (dx > 48) go(-1);
  };

  return (
    <section
      className="hero-viewport relative box-border flex min-h-0 flex-col overflow-hidden bg-[#08080c]"
      style={{ ["--hero-autoplay-ms" as string]: `${AUTOPLAY_MS}ms` }}
      aria-roledescription="carousel"
      aria-label="Featured stories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {slides.map((slide, i) => {
          const isActive = i === index;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 overflow-hidden transition-opacity duration-[1000ms] ease-out",
                isActive ? "z-[1] opacity-100" : "z-0 opacity-0",
                reducedMotion && "duration-0",
              )}
            >
              <div
                className={cn(
                  "relative h-full w-full will-change-transform",
                  !reducedMotion && "transition-transform duration-[1.15s] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive && !reducedMotion ? "scale-[1.05]" : "scale-100",
                )}
              >
                <Image
                  src={slide.image}
                  alt={isActive ? slide.imageAlt : ""}
                  fill
                  priority={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={cn("object-cover", !slide.objectPosition && "object-center")}
                  style={slide.objectPosition ? { objectPosition: slide.objectPosition } : undefined}
                  sizes="100vw"
                />
              </div>
            </div>
          );
        })}
        {/* Readability: left column + bottom weight */}
        <div
          className="absolute inset-0 z-[2]"
          style={{
            background: `
              linear-gradient(105deg, rgba(4,4,8,0.94) 0%, rgba(4,4,8,0.72) 28%, rgba(4,4,8,0.2) 52%, rgba(4,4,8,0.08) 100%),
              linear-gradient(to top, rgba(3,3,6,0.95) 0%, rgba(3,3,6,0.55) 28%, transparent 58%, rgba(3,3,6,0.35) 100%)
            `,
          }}
        />
      </div>

      <div
        ref={scrollContentRef}
        className="relative z-20 mx-auto flex h-full min-h-0 w-full max-w-6xl flex-1 flex-col justify-end overflow-x-hidden overflow-y-auto overscroll-y-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8 sm:pt-8 lg:max-w-7xl lg:overflow-y-visible lg:px-14 lg:pb-12 lg:pt-10"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-end">
          <div
            key={active.id}
            className={cn(
              "max-w-xl text-left sm:max-w-2xl",
              !reducedMotion && "animate-hero-text-in",
            )}
            aria-live="polite"
          >
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              {active.eyebrow ? (
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-400 sm:text-[11px]">
                  {active.eyebrow}
                </p>
              ) : null}
              <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden />
              <p className="font-heading text-[11px] font-medium tabular-nums tracking-wide text-[var(--color-hero-gold)] sm:text-xs">
                {String(index + 1).padStart(2, "0")}
                <span className="mx-1.5 text-white/35">/</span>
                {String(len).padStart(2, "0")}
              </p>
            </div>

            <h1 className="font-heading text-[clamp(1.55rem,5.5vw+0.35rem,2.35rem)] font-semibold leading-[1.08] tracking-tight lg:text-[clamp(2rem,6vw+0.4rem,3.75rem)]">
              <span className="text-white">{active.title}</span>
              {active.titleAccent ? (
                <>
                  <br />
                  <span className="bg-gradient-to-r from-[var(--color-hero-gold)] to-[#e8d4a8] bg-clip-text text-transparent">
                    {active.titleAccent}
                  </span>
                </>
              ) : null}
            </h1>

            <p className="mt-3 max-w-lg border-l-2 border-[var(--color-hero-gold)]/70 pl-4 text-sm leading-relaxed text-zinc-300 line-clamp-3 sm:mt-5 sm:max-w-xl sm:pl-5 sm:text-base lg:line-clamp-none">
              {active.description}
            </p>

            {trustChips.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {trustChips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-md border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-medium text-zinc-200 backdrop-blur-sm sm:text-xs"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-4 sm:mt-5">
              <Link
                href={rentalsCatalog.href}
                className={cn(primaryCtaClassName, "inline-flex w-fit max-w-full cursor-pointer text-center")}
              >
                {rentalsCatalog.ctaPrimary}
              </Link>
            </div>
          </div>

          <div className="mt-5 flex shrink-0 flex-col gap-3 sm:mt-10 sm:gap-4 lg:mt-12">
            <div className="flex w-full max-w-md flex-col gap-2">
              <div className="h-px w-full overflow-hidden rounded-full bg-white/[0.12]">
                <div
                  key={index}
                  className={cn(
                    "h-full w-full origin-left bg-gradient-to-r from-[var(--color-hero-gold)] to-[#e4cf94]",
                    !reducedMotion && "animate-hero-autoplay-progress",
                    paused && !reducedMotion && "[animation-play-state:paused]",
                  )}
                />
              </div>
              <div className="flex items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px]">
                <span className="truncate text-zinc-400">{active.label}</span>
                <span className="shrink-0 tabular-nums text-zinc-500">
                  {(AUTOPLAY_MS / 1000).toFixed(0)}s
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "inline-flex w-fit shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hero-gold)] sm:text-xs",
                    i === index
                      ? "bg-[var(--color-hero-gold)]/20 text-[var(--color-hero-gold)] ring-1 ring-[var(--color-hero-gold)]/40"
                      : "bg-white/[0.06] text-zinc-400 ring-1 ring-transparent hover:bg-white/[0.1] hover:text-zinc-200",
                  )}
                  aria-label={`Go to slide ${i + 1}: ${slide.label}`}
                  aria-current={i === index ? "true" : undefined}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
