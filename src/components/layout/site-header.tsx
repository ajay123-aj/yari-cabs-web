import Link from "next/link";
import { navLinks, site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="border-b border-white/[0.06] md:border-b-0">
      <div className="mx-auto flex h-[3.75rem] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-sm font-bold tracking-tight text-white shadow-inner backdrop-blur-sm transition group-hover:border-[var(--color-hero-gold)]/40 group-hover:bg-white/[0.14]"
            aria-hidden
          >
            Y
          </span>
          <span className="font-heading text-xl font-semibold tracking-tight text-white">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 backdrop-blur-md md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition",
                link.activeMatch === "fleet"
                  ? "bg-white/15 text-white shadow-inner ring-1 ring-white/15"
                  : "text-zinc-400 hover:bg-white/[0.08] hover:text-white",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${site.phone.replace(/\D/g, "")}`}
            className="hidden text-sm font-medium text-zinc-400 transition hover:text-[var(--color-hero-gold)] lg:block"
          >
            {site.phone}
          </a>
          <button
            type="button"
            className="hidden text-sm font-semibold text-zinc-300 transition hover:text-white sm:block"
          >
            Sign in
          </button>
          <Button
            variant="primary"
            className="rounded-full border border-white/10 bg-gradient-to-b from-[var(--color-accent)] to-[#e85a18] px-5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-black/30"
          >
            Book now
          </Button>
        </div>
      </div>
    </header>
  );
}

export function MobileNavBar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto px-4 py-2.5 md:hidden",
        className,
      )}
    >
      <div className="mx-auto flex w-fit justify-center gap-2">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition",
              link.activeMatch === "fleet"
                ? "border border-[var(--color-hero-gold)]/40 bg-[var(--color-hero-gold)]/15 text-[var(--color-hero-gold)]"
                : "border border-white/10 bg-white/[0.05] text-zinc-300 hover:border-white/20 hover:text-white",
            )}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
