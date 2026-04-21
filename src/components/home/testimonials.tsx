import Image from "next/image";

const av = "auto=format&fit=crop&w=320&h=320&q=88";

const testimonials = [
  {
    quote:
      "We needed three identical SUVs for a roadshow with zero drama. Yari staged the vehicles at the FBO, matched water temps in every cabin, and texted before we thought to ask.",
    name: "Elena Whitmore",
    title: "Creative Director, Northwind Studio",
    avatar: `https://images.unsplash.com/photo-1580489944761-15a19d654956?${av}`,
    rating: "4.98",
  },
  {
    quote:
      "Transparent toll policy, driver who actually knew alternate bridges, and receipts my finance team loved. Felt closer to a private mobility desk than a rental counter.",
    name: "Marcus Chen",
    title: "Partner, Valecrest Capital",
    avatar: `https://images.unsplash.com/photo-1560250097-0b93528c311a?${av}`,
    rating: "5.0",
  },
  {
    quote:
      "The alpine itinerary was obsessive in the best way—chalet keys before we parked, sommelier notes in the lead SUV, chase van for luggage so the convoy stayed pristine.",
    name: "Sofia Alvarez",
    title: "Travel Editor, Drift Magazine",
    avatar: `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?${av}`,
    rating: "4.96",
  },
] as const;

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 text-[var(--color-hero-gold)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="m10 1.5 2.35 5.95h6.2l-5 3.85 1.9 6.2L10 13.6 4.55 17.5l1.9-6.2-5-3.85h6.2L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [lead, ...others] = testimonials;

  return (
    <section className="border-t border-white/[0.08] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-accent)]">Social proof</p>
            <h2 className="font-heading mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Voices of people who hate surprises on the road.
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium text-zinc-400">
            Average trip rating across chauffeur, coach, bike, and self-drive bookings last quarter.
            <span className="mt-1 block font-heading text-3xl font-semibold text-[var(--color-hero-gold)]">4.97 / 5</span>
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <figure className="glass-panel flex flex-col rounded-[var(--radius-2xl)] p-8 lg:col-span-7 lg:p-10">
            <Stars />
            <blockquote className="font-heading mt-6 text-xl font-medium leading-relaxed text-zinc-100 sm:text-2xl">
              “{lead.quote}”
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-8">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white/10">
                  <Image
                    src={lead.avatar}
                    alt={`Photo of ${lead.name}`}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-white">{lead.name}</p>
                  <p className="text-sm text-zinc-400">{lead.title}</p>
                </div>
              </div>
              <p className="rounded-full border border-[var(--color-hero-gold)]/30 bg-[var(--color-hero-gold)]/10 px-4 py-1.5 text-sm font-bold text-[var(--color-hero-gold)]">
                {lead.rating} trip
              </p>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {others.map((t) => (
              <figure key={t.name} className="glass flex flex-1 flex-col rounded-2xl p-6">
                <Stars />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-200">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={`Photo of ${t.name}`} fill className="object-cover" sizes="40px" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{t.name}</p>
                    <p className="truncate text-xs text-zinc-500">{t.title}</p>
                  </div>
                  <span className="ml-auto text-xs font-bold text-[var(--color-hero-gold)]">{t.rating}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
