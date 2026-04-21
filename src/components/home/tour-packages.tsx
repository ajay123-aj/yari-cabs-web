import Image from "next/image";
import Link from "next/link";
import { tours } from "@/config/site";
import { Button } from "@/components/ui/button";

const tourHighlights = ["Hotel blocks", "Private dining", "Chase vehicles"] as const;

export function TourPackages() {
  const [a, b, c] = tours;

  return (
    <section
      id="destinations"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[var(--color-canvas-mid)] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(201,168,106,0.09),transparent_55%),radial-gradient(ellipse_60%_45%_at_0%_100%,rgba(255,107,33,0.06),transparent_50%)]"
        aria-hidden
      />
      <div className="bg-grid-faint pointer-events-none absolute inset-0 opacity-35" aria-hidden />

      <div className="relative mx-auto max-w-7xl">
        <header className="mb-14 flex flex-col gap-10 lg:mb-20 lg:flex-row lg:items-start lg:justify-between lg:gap-16 xl:gap-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 shrink-0 bg-gradient-to-r from-transparent to-[var(--color-hero-gold)]/70 sm:w-14" aria-hidden />
              <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[var(--color-hero-gold)]">
                Curated drives
              </p>
            </div>
            <h2 className="font-heading mt-6 text-[clamp(1.85rem,4.2vw+0.4rem,3.35rem)] font-semibold leading-[1.12] tracking-tight">
              <span className="text-white">
                Itineraries designed around the view in your windshield
              </span>
              <span className="text-[var(--color-hero-gold)]">—not a checklist.</span>
            </h2>
          </div>

          <div className="flex max-w-lg flex-col gap-6 lg:max-w-md lg:pt-1 xl:max-w-lg">
            <p className="border-l-2 border-[var(--color-hero-gold)]/45 pl-5 text-base leading-relaxed text-zinc-400 sm:pl-6 sm:text-[1.05rem]">
              Fixed-route tours with hotel blocks, private dining, and chase vehicles when you want the whole crew
              along.
            </p>
            <ul className="flex flex-wrap gap-2 pl-1 sm:pl-2">
              {tourHighlights.map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium tracking-wide text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-2">
          <article className="glass-panel group relative flex min-h-[420px] overflow-hidden rounded-[var(--radius-2xl)] lg:col-span-7 lg:row-span-2 lg:min-h-[560px]">
            <Image
              src={a.image}
              alt={a.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
            <div className="relative z-10 flex h-full flex-col justify-between p-8 sm:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">{a.eyebrow}</p>
                <h3 className="font-heading mt-4 max-w-lg text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.5rem]">
                  {a.title}
                </h3>
                <p className="mt-3 max-w-md text-sm text-white/75">{a.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{a.priceLabel}</p>
                  <p className="font-heading text-3xl font-semibold text-white">{a.price}</p>
                </div>
                <Link
                  href="#"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition hover:border-[var(--color-hero-gold)]/50 hover:bg-[var(--color-hero-gold)]/20"
                >
                  {a.cta}
                </Link>
              </div>
            </div>
          </article>

          <article className="glass-panel group relative flex min-h-[260px] overflow-hidden rounded-[var(--radius-2xl)] lg:col-span-5 lg:row-start-1">
            <Image
              src={b.image}
              alt={b.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">{b.eyebrow}</p>
              <h3 className="font-heading mt-2 text-2xl font-semibold sm:text-3xl">{b.title}</h3>
              <p className="mt-1 text-sm text-white/70">{b.subtitle}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="font-heading text-xl font-semibold">{b.price}</p>
                <Button className="rounded-full border-0 px-5 py-2 text-[11px] font-bold uppercase tracking-widest">
                  {b.cta}
                </Button>
              </div>
            </div>
          </article>

          <article className="glass-panel group relative flex min-h-[260px] overflow-hidden rounded-[var(--radius-2xl)] lg:col-span-5 lg:row-start-2">
            <Image
              src={c.image}
              alt={c.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-center p-7 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">{c.eyebrow}</p>
              <h3 className="font-heading mt-2 text-2xl font-semibold sm:text-3xl">{c.title}</h3>
              <p className="mt-2 text-sm text-white/70">{c.subtitle}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <p className="font-heading text-xl font-semibold">{c.price}</p>
                <Link
                  href="#"
                  className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/20"
                >
                  {c.cta}
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
