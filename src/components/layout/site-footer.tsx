import Link from "next/link";
import { rentalsCatalog, site } from "@/config/site";

function IconGlobe() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3h3l2 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 12l5 2v3a2 2 0 0 1-2.2 2A19 19 0 0 1 6.5 5.2 2 2 0 0 1 6.5 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const directoryLinks = [
  { label: rentalsCatalog.navLabel, href: rentalsCatalog.href },
  { label: "Tours", href: "/#destinations" },
  { label: "Offers", href: "/#offers" },
  { label: "Contact", href: "/#support" },
  { label: "Sign in", href: "/sign-in" },
  { label: "Sign up", href: "/sign-up" },
] as const;

const legalLinks = [
  { label: "Terms of service", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Insurance & liability", href: "#" },
] as const;

export function SiteFooter() {
  const tel = `tel:${site.phone.replace(/\D/g, "")}`;

  return (
    <footer id="support" className="border-t border-white/[0.08] glass-subtle">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-heading text-xl font-semibold tracking-tight text-white">{site.name}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">{site.description}</p>
            <div className="mt-6 flex gap-4 text-zinc-500">
              <a href="#" className="transition hover:text-[var(--color-hero-gold)]" aria-label="Website">
                <IconGlobe />
              </a>
              <a href={`mailto:${site.email}`} className="transition hover:text-[var(--color-hero-gold)]" aria-label="Email">
                <IconMail />
              </a>
              <a href={tel} className="transition hover:text-[var(--color-hero-gold)]" aria-label="Phone">
                <IconPhone />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Explore</p>
            <ul className="mt-4 space-y-3 text-sm font-medium text-zinc-300">
              {directoryLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Legal</p>
            <ul className="mt-4 space-y-3 text-sm font-medium text-zinc-300">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Concierge</p>
            <p className="mt-4 text-sm text-zinc-400">
              <a className="font-medium text-white transition hover:text-[var(--color-hero-gold)]" href={tel}>
                {site.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              <a
                className="font-medium text-white transition hover:text-[var(--color-hero-gold)]"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Avg. response under 4 minutes, 6am–midnight local.
            </p>
          </div>
        </div>

        <p className="mt-12 border-t border-white/[0.08] pt-8 text-left text-xs text-zinc-500">
          © {new Date().getFullYear()} {site.name} Mobility. Chauffeur, self-drive, and packaged tours. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
