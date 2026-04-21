import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";

export type AuthPageVariant = "sign-in" | "sign-up" | "sign-out";

type AuthPageShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  variant: AuthPageVariant;
};

const variantCopy: Record<
  AuthPageVariant,
  { eyebrow: string; headline: string; body: string }
> = {
  "sign-in": {
    eyebrow: "Member access",
    headline: "Back behind the wheel",
    body: "Pick up where you left off—trips, receipts, and chauffeur preferences in one place.",
  },
  "sign-up": {
    eyebrow: "Join Yari",
    headline: "Drive in good company",
    body: "Create one account for self-drive, chauffeur rides, and curated escapes—no spam, ever.",
  },
  "sign-out": {
    eyebrow: "Session",
    headline: "See you soon",
    body: "Thanks for riding with us. Your next escape is only a few taps away.",
  },
};

function AuthAmbient() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="auth-ambient-drift absolute -left-1/4 -top-1/3 h-[120%] w-[90%] rounded-full opacity-90 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255, 107, 33, 0.35), transparent 70%), radial-gradient(closest-side, rgba(201, 168, 106, 0.12), transparent 65%)",
        }}
      />
      <div
        className="auth-ambient-drift absolute -right-1/4 top-1/4 h-[85%] w-[70%] rounded-full opacity-80 blur-3xl [animation-delay:-7s]"
        style={{
          background: "radial-gradient(closest-side, rgba(99, 102, 241, 0.12), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 bg-grid-faint opacity-[0.35]"
        style={{ maskImage: "radial-gradient(ellipse 80% 70% at 50% 20%, black, transparent)" }}
      />
    </div>
  );
}

export function AuthPageShell({ title, subtitle, children, variant }: AuthPageShellProps) {
  const side = variantCopy[variant];

  return (
    <main className="auth-viewport relative flex flex-1 flex-col">
      <AuthAmbient />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10 lg:flex-row lg:items-stretch lg:gap-10 lg:px-8 lg:py-12">
        {/* Brand column — desktop */}
        <section className="relative mb-8 hidden flex-1 flex-col justify-center lg:flex lg:pr-4">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/40 p-10 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="auth-card-sheen pointer-events-none absolute inset-0 opacity-80" />
            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-hero-gold)]">
                {side.eyebrow}
              </p>
              <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white xl:text-5xl">
                {side.headline}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400">{side.body}</p>
              <div className="mt-10 flex flex-wrap gap-2">
                {["No surge", "Human support", "Licensed rentals"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-300"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Form column */}
        <div className="relative flex w-full flex-1 flex-col justify-center lg:max-w-md lg:flex-none xl:max-w-lg">
          <Link
            href="/"
            aria-label={`Go to ${site.name} homepage`}
            className="group mb-7 -mx-1 inline-flex w-fit max-w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center text-zinc-500 transition group-hover:-translate-x-0.5 group-hover:text-[var(--color-hero-gold)]"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12H4" />
                <path d="M10 18 4 12l6-6" />
              </svg>
            </span>
            <span className="min-w-0 border-b border-transparent pb-px text-[0.9375rem] leading-snug text-zinc-500 transition group-hover:border-[var(--color-hero-gold)]/45 group-hover:text-zinc-200">
              Back to{" "}
              <span className="font-heading font-semibold text-zinc-200 group-hover:text-white">{site.name}</span>
            </span>
          </Link>

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-zinc-950/55 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[var(--color-accent)]/20 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[var(--color-hero-gold)]/10 blur-3xl"
              aria-hidden
            />

            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 lg:hidden">{side.eyebrow}</p>
              <h1 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h1>
              {subtitle ? (
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-[0.95rem]">{subtitle}</p>
              ) : null}
              <div className="mt-8">{children}</div>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-zinc-600 sm:text-xs">
            Secure preview · OTP is simulated ({site.name} demo)
          </p>
        </div>
      </div>
    </main>
  );
}
