import Link from "next/link";
import { navLinks, site } from "@/config/site";
import { SiteHeaderActions } from "@/components/layout/site-header-actions";
import { SiteHeaderMobileMenu } from "@/components/layout/site-header-mobile-menu";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="relative isolate border-b border-white/[0.06] md:border-b-0">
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

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <a
            href={`tel:${site.phone.replace(/\D/g, "")}`}
            className="hidden text-sm font-medium text-zinc-400 transition hover:text-[var(--color-hero-gold)] lg:block"
          >
            {site.phone}
          </a>
          <SiteHeaderActions />
          <SiteHeaderMobileMenu />
        </div>
      </div>
    </header>
  );
}
