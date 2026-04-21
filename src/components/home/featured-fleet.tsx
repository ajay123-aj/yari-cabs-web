import Image from "next/image";
import Link from "next/link";
import { fleet, fleetHomeSpotlightNames, rentalsCatalog } from "@/config/site";
import { Button } from "@/components/ui/button";
import { formatInr } from "@/lib/format-inr";
import { cn } from "@/lib/utils";

const HOMEPAGE_SIDE_CARDS = 3;

export function FeaturedFleet() {
  const primary = fleet.find((c) => c.featured) ?? fleet[0];
  const rest = fleet.filter((c) => !c.featured).slice(0, HOMEPAGE_SIDE_CARDS);

  return (
    <section id="fleet" className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent)]">Hand-picked rentals</p>
            <h2 className="font-heading mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Vehicles people ask for by name—not “or similar.”
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              <span className="text-zinc-300">{fleetHomeSpotlightNames.join(" · ")}</span>
              {fleet.length > fleetHomeSpotlightNames.length ? (
                <>
                  {" "}
                  and {fleet.length - fleetHomeSpotlightNames.length} more named models across sedans, SUVs, MPVs,
                  bikes, tempo travellers, and Volvo coaches—each listed by the exact vehicle you get.
                </>
              ) : (
                <> Each listing names the exact vehicle you get.</>
              )}
            </p>
          </div>
          <Link
            href={rentalsCatalog.href}
            className="group inline-flex items-center gap-2 text-sm font-bold text-zinc-400 underline-offset-4 transition hover:text-[var(--color-hero-gold)]"
          >
            {rentalsCatalog.ctaViewAll}
            <span className="transition group-hover:translate-x-0.5" aria-hidden>
              →
            </span>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
          <article
            className={cn(
              "glass-panel group relative flex flex-col overflow-hidden rounded-[var(--radius-2xl)] transition hover:-translate-y-0.5 lg:col-span-2 lg:row-span-2",
            )}
          >
            <div className="relative aspect-[16/11] w-full lg:min-h-[300px] lg:flex-1">
              <Image
                src={primary.image}
                alt={primary.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                {primary.tag}
              </span>
              <div className="absolute bottom-5 left-5 right-5 text-white lg:max-w-lg">
                <h3 className="font-heading text-2xl font-semibold sm:text-3xl">{primary.name}</h3>
                <p className="mt-2 text-sm text-white/80">{primary.blurb}</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-white/[0.08] bg-black/30 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">From</p>
                <p className="font-heading text-3xl font-semibold text-[var(--color-hero-gold)]">
                  {formatInr(primary.price)}
                  <span className="text-sm font-semibold text-zinc-500"> / day</span>
                </p>
                <p className="mt-2 text-sm text-zinc-400">{primary.features.join(" · ")}</p>
              </div>
              <Button variant="outline" className="w-full shrink-0 rounded-xl px-8 py-3 text-xs font-bold uppercase tracking-widest sm:w-auto">
                Reserve
              </Button>
            </div>
          </article>

          {rest.map((car) => (
            <article
              key={car.id}
              className="glass-panel group flex flex-col overflow-hidden rounded-[var(--radius-2xl)] transition hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/10] w-full shrink-0">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {car.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col border-t border-white/[0.08] bg-black/25 p-5 backdrop-blur-md">
                <h3 className="font-heading text-lg font-semibold text-white">{car.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{car.blurb}</p>
                <p className="mt-3 font-heading text-xl font-semibold text-[var(--color-hero-gold)]">
                  {formatInr(car.price)}
                  <span className="text-xs font-semibold text-zinc-500"> / day</span>
                </p>
                <p className="mt-2 text-xs text-zinc-500">{car.features.slice(0, 3).join(" · ")}</p>
                <Button variant="outline" className="mt-4 w-full rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-widest">
                  Book
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
