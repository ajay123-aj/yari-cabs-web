"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { fleet, fleetFilterOptions, site, type FleetFilterId } from "@/config/site";
import { formatInr } from "@/lib/format-inr";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

export function RentalsCatalog() {
  const [filter, setFilter] = useState<FleetFilterId>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (filter === "all") return [...fleet];
    return fleet.filter((v) => v.category === filter);
  }, [filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [filter]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const sliceStart = (page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(sliceStart, sliceStart + PAGE_SIZE);
  const showingFrom = filtered.length === 0 ? 0 : sliceStart + 1;
  const showingTo = sliceStart + pageItems.length;

  return (
    <div className="mt-10 lg:mt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Filter by type</p>
          <p className="mt-1 text-sm text-zinc-400">Cars, bikes, tempo travellers, Volvo buses, and more.</p>
        </div>
        <p className="text-sm text-zinc-500">
          <span className="font-medium text-zinc-300">{filtered.length}</span> vehicles · from-rates in{" "}
          <span className="text-[var(--color-hero-gold)]">INR / day</span>
        </p>
      </div>

      <div
        className="mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Vehicle categories"
      >
        {fleetFilterOptions.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(opt.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition sm:text-xs",
                active
                  ? "border-[var(--color-accent)]/55 bg-[var(--color-accent)]/18 text-white shadow-[0_0_28px_-12px_rgba(255,107,33,0.55)]"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-zinc-200",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-zinc-400">
          No vehicles in this category yet. Try <span className="text-white">All</span>.
        </p>
      ) : (
        <>
          <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {pageItems.map((v) => (
              <li key={v.id}>
                <article
                  className={cn(
                    "glass-panel group flex h-full flex-col overflow-hidden rounded-[var(--radius-2xl)] transition hover:-translate-y-0.5",
                    v.featured && "ring-1 ring-[var(--color-hero-gold)]/35",
                  )}
                >
                  <div className="relative aspect-[16/10] w-full shrink-0">
                    <Image
                      src={v.image}
                      alt={v.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {v.featured ? (
                      <span className="absolute right-4 top-4 rounded-full border border-[var(--color-hero-gold)]/50 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--color-hero-gold)] backdrop-blur-md">
                        Featured
                      </span>
                    ) : null}
                    <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {v.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-white/[0.08] bg-black/25 p-5 backdrop-blur-md sm:p-6">
                    <h2 className="font-heading text-lg font-semibold text-white sm:text-xl">{v.name}</h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">{v.blurb}</p>
                    <p className="mt-4 font-heading text-2xl font-semibold text-[var(--color-hero-gold)]">
                      {formatInr(v.price)}
                      <span className="text-sm font-semibold text-zinc-500"> / day</span>
                    </p>
                    <p className="mt-2 text-xs text-zinc-500">{v.features.join(" · ")}</p>
                    <Button
                      variant="outline"
                      className="mt-5 w-full rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-widest"
                    >
                      Reserve
                    </Button>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:justify-between">
            <p className="order-2 text-center text-sm text-zinc-500 sm:order-1 sm:text-left">
              Showing{" "}
              <span className="font-medium text-zinc-300">
                {showingFrom}–{showingTo}
              </span>{" "}
              of <span className="font-medium text-zinc-300">{filtered.length}</span>
            </p>

            {totalPages > 1 ? (
              <nav
                className="order-1 flex flex-wrap items-center justify-center gap-2 sm:order-2"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className={cn(
                    "rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-35",
                  )}
                >
                  Prev
                </button>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      aria-current={n === page ? "page" : undefined}
                      className={cn(
                        "flex h-10 min-w-10 items-center justify-center rounded-xl border text-sm font-semibold transition",
                        n === page
                          ? "border-[var(--color-accent)]/45 bg-[var(--color-accent)]/15 text-white shadow-[0_0_20px_-8px_rgba(255,107,33,0.45)]"
                          : "border-transparent bg-transparent text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200",
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className={cn(
                    "rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-35",
                  )}
                >
                  Next
                </button>
              </nav>
            ) : null}
          </div>
        </>
      )}

      <p className="mt-10 text-center text-sm text-zinc-500">
        Questions?{" "}
        <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="text-[var(--color-hero-gold)] transition hover:underline">
          {site.phone}
        </a>
      </p>
    </div>
  );
}
