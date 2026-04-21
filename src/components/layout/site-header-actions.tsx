"use client";

import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { formatPhoneDisplay } from "@/lib/phone";
import { cn } from "@/lib/utils";

export function SiteHeaderActions() {
  const { user, hydrated } = useAuth();

  if (!hydrated) {
    return (
      <div className="flex items-center gap-2 sm:gap-3" aria-hidden>
        <span className="h-5 w-16 animate-pulse rounded-md bg-white/10 sm:w-20" />
      </div>
    );
  }

  if (user) {
    const label =
      user.fullName?.split(/\s+/)[0] ??
      (user.mobile ? formatPhoneDisplay(user.mobile) : "Account");

    return (
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <span className="hidden max-w-[10rem] truncate text-sm font-medium text-zinc-300 lg:inline">
          Hi, {label}
        </span>
        <Link
          href="/sign-out"
          className={cn(
            "shrink-0 rounded-lg px-2 py-1.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.06] hover:text-white sm:px-3 sm:text-sm",
          )}
        >
          Sign out
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Link
        href="/sign-in"
        className="shrink-0 rounded-lg px-2 py-1.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.06] hover:text-white sm:px-3 sm:text-sm"
      >
        Sign in
      </Link>
    </div>
  );
}
