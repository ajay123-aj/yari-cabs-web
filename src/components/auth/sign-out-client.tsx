"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";

export function SignOutClient() {
  const router = useRouter();
  const { signOut, user, hydrated } = useAuth();
  const [done, setDone] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (!hydrated || ran.current) return;

    if (!user) {
      ran.current = true;
      router.replace("/sign-in");
      return;
    }

    ran.current = true;
    signOut();
    setDone(true);
    const id = window.setTimeout(() => {
      router.replace("/");
      router.refresh();
    }, 900);
    return () => window.clearTimeout(id);
  }, [hydrated, user, router, signOut]);

  return (
    <div className="flex flex-col items-center space-y-8 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div
          className={cn(
            "absolute inset-0 rounded-full border-2 border-white/10",
            !done && "border-t-[var(--color-accent)] motion-safe:animate-spin",
          )}
          style={{ animationDuration: "0.85s" }}
          aria-hidden
        />
        <div
          className="absolute inset-2 rounded-full bg-gradient-to-br from-[var(--color-accent)]/25 to-transparent blur-sm"
          aria-hidden
        />
        <span className="relative text-2xl" aria-hidden>
          {done ? "✓" : "…"}
        </span>
      </div>
      <div>
        <p className="font-heading text-lg font-semibold text-white">
          {done ? "You are signed out" : "Signing you out"}
        </p>
        <p className="mt-2 text-sm text-zinc-400">
          {done ? "Redirecting you home." : "Clearing your session securely."}
        </p>
      </div>
      <Link
        href="/"
        className={cn(
          "inline-flex w-full items-center justify-center rounded-2xl border border-white/20 bg-white/[0.07] px-6 py-3.5 text-sm font-semibold text-white shadow-inner backdrop-blur-md transition hover:border-white/35 hover:bg-white/[0.11] sm:w-auto",
        )}
      >
        Back to home
      </Link>
    </div>
  );
}
