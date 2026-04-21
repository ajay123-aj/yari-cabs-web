import { Fragment } from "react";

const items = [
  "Airport transfers",
  "Bike rentals",
  "Volvo coach charters",
  "Tempo travellers",
  "Executive roadshows",
  "Intercity drives",
] as const;

function MarqueeSegment({ prefix }: { prefix: "a" | "b" }) {
  return (
    <div
      className="flex shrink-0 items-center gap-7 sm:gap-10 lg:gap-12"
      aria-hidden={prefix === "b"}
    >
      {items.map((item, i) => (
        <Fragment key={`${prefix}-${item}`}>
          {i > 0 ? (
            <span
              className="select-none text-[13px] text-[var(--color-hero-gold)]/50 sm:text-sm"
              aria-hidden
            >
              ✦
            </span>
          ) : null}
          <span className="font-heading whitespace-nowrap text-sm font-medium tracking-tight text-zinc-100 sm:text-base">
            {item}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function TrustMarquee() {
  return (
    <section
      className="relative overflow-hidden border-y border-white/[0.08]"
      aria-label="Popular booking types"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.055)_0%,rgba(255,255,255,0.02)_45%,transparent_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.32em] text-zinc-500">
          Booked every week for
        </p>
      </div>

      {/* Infinite marquee */}
      <div className="motion-reduce:hidden relative py-5 sm:py-6">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[var(--color-canvas)] via-[var(--color-canvas)]/85 to-transparent sm:w-24 lg:w-32"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[var(--color-canvas)] via-[var(--color-canvas)]/85 to-transparent sm:w-24 lg:w-32"
          aria-hidden
        />

        <div className="flex overflow-hidden">
          <div className="flex w-max animate-trust-marquee-scroll">
            <div className="flex shrink-0 items-center pr-10 sm:pr-14">
              <MarqueeSegment prefix="a" />
            </div>
            <div className="flex shrink-0 items-center pr-10 sm:pr-14">
              <MarqueeSegment prefix="b" />
            </div>
          </div>
        </div>
      </div>

      {/* Reduced motion: static chips */}
      <div className="hidden flex-wrap items-center justify-center gap-2 px-4 py-6 motion-reduce:flex sm:gap-2.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-center text-[11px] font-medium leading-snug text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-4 sm:text-xs"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
