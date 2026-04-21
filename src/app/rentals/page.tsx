import type { Metadata } from "next";
import Link from "next/link";
import { RentalsCatalog } from "@/components/rentals/rentals-catalog";
import { rentalsCatalog, site } from "@/config/site";

export const metadata: Metadata = {
  title: rentalsCatalog.pageTitle,
  description: `See available vehicles at ${site.name}—cars, bikes, tempo travellers, Volvo & mini buses, coaches, and more. Indicative from-rates in INR per day.`,
};

export default function RentalsPage() {
  return (
    <main className="relative flex-1 overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(201,168,106,0.08),transparent_50%),radial-gradient(ellipse_55%_40%_at_0%_100%,rgba(255,107,33,0.06),transparent_45%)]"
        aria-hidden
      />
      <div className="bg-grid-faint pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative mx-auto max-w-7xl">
        <nav className="text-sm text-zinc-500" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-[var(--color-hero-gold)]">
            Home
          </Link>
          <span className="mx-2 text-zinc-600" aria-hidden>
            /
          </span>
          <span className="text-zinc-400">{rentalsCatalog.breadcrumb}</span>
        </nav>

        <div className="mt-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--color-accent)]">Fleet &amp; charters</p>
          <h1 className="font-heading mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {rentalsCatalog.pageTitle}
          </h1>
          <p className="mt-4 border-l-2 border-[var(--color-hero-gold)]/50 pl-4 text-base leading-relaxed text-zinc-400 sm:pl-5">
            Cars, premium motorcycles, tempo travellers, Volvo-class coaches, and chauffeur options—filter by type,
            compare from-rates in Indian rupees (per day, indicative), and reserve when you are ready.
          </p>
        </div>

        <RentalsCatalog />
      </div>
    </main>
  );
}
