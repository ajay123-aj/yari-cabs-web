import Link from "next/link";
import { rentalsCatalog } from "@/config/site";

export function OffersStrip() {
  return (
    <section id="offers" className="relative border-y border-white/[0.08] px-4 py-6 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/10 via-transparent to-[var(--color-hero-gold)]/10 opacity-70"
        aria-hidden
      />
      <div className="glass-panel relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 rounded-2xl px-5 py-5 sm:flex-row sm:px-8 sm:py-6">
        <div className="text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent)]">Member perk</p>
          <p className="mt-1 max-w-xl text-sm font-medium text-zinc-200 sm:text-base">
            First chauffeur hour free on any 3-day car or MPV rental this month—plus priority upgrades to larger vehicles when available.
          </p>
        </div>
        <Link
          href={rentalsCatalog.href}
          className="shrink-0 rounded-full border border-white/20 bg-white/[0.08] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur transition hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent)]/20"
        >
          {rentalsCatalog.ctaOffers}
        </Link>
      </div>
    </section>
  );
}
