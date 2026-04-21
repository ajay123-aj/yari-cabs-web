import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const telHref = `tel:${site.phone.replace(/\D/g, "")}`;

export function CtaBand() {
  return (
    <section className="border-t border-white/[0.08] px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-panel mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-heading max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Tell us the occasion—we&apos;ll match the vehicle, the chauffeur, and the backup plan.
          </h2>
          <p className="mt-3 max-w-lg text-sm text-zinc-400">
            Corporate contracts, wedding weekends, or a single airport pickup—same team, same standards.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
          <Link
            href={telHref}
            className={cn(
              "inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-[var(--color-accent)] to-[#e85a18] px-8 text-center text-xs font-bold uppercase tracking-widest text-white shadow-lg transition hover:brightness-110",
              "w-full sm:w-auto",
            )}
          >
            Call {site.phone}
          </Link>
          <Link
            href={`mailto:${site.email}`}
            className="text-center text-sm font-semibold text-zinc-400 underline-offset-4 transition hover:text-[var(--color-hero-gold)] hover:underline sm:px-4"
          >
            {site.email}
          </Link>
        </div>
      </div>
    </section>
  );
}
