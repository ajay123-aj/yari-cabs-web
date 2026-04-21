"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AuthField, AuthPrimaryButton, authInputClassName } from "@/components/auth/auth-fields";
import { AuthStepRail } from "@/components/auth/auth-step-rail";
import { OtpSlots } from "@/components/auth/otp-slots";
import { DEMO_OTP, useAuth } from "@/context/auth-context";
import { formatPhoneDisplay, isValidPhoneDigits, normalizePhone } from "@/lib/phone";
import { cn } from "@/lib/utils";

type Step = "details" | "otp";

function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function SignUpForm() {
  const router = useRouter();
  const { completeSignUp, user, hydrated } = useAuth();
  const [step, setStep] = useState<Step>("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);

  const digits = normalizePhone(mobile);

  useEffect(() => {
    if (step !== "otp") return;
    const el = document.getElementById("signup-otp-0") as HTMLInputElement | null;
    requestAnimationFrame(() => {
      el?.focus();
      el?.select();
    });
  }, [step]);

  const goOtp = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      setError(null);
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (!isValidEmail(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      if (!isValidPhoneDigits(digits)) {
        setError("Enter a valid mobile number (at least 10 digits).");
        return;
      }
      setOtp("");
      setStep("otp");
    },
    [digits, email, fullName],
  );

  const verify = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      setError(null);
      const code = otp.replace(/\D/g, "");
      if (code.length !== 6) {
        setError("Enter the 6-digit code.");
        return;
      }
      if (code !== DEMO_OTP) {
        setError("Invalid code. For this preview, use 123456.");
        return;
      }
      completeSignUp({
        mobileDigits: digits,
        fullName: fullName.trim(),
        email: email.trim(),
      });
      router.push("/");
      router.refresh();
    },
    [completeSignUp, digits, email, fullName, otp, router],
  );

  if (hydrated && user) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 text-center shadow-inner">
        <p className="text-sm font-medium text-zinc-200">You are already signed in.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <AuthPrimaryButton type="button" className="sm:w-auto sm:min-w-[10rem]" onClick={() => router.push("/")}>
            Go home
          </AuthPrimaryButton>
          <Link
            href="/sign-out"
            className={cn(
              "inline-flex w-full items-center justify-center rounded-2xl border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold tracking-wide text-white transition hover:border-white/40 hover:bg-white/[0.06] sm:w-auto sm:min-w-[10rem]",
            )}
          >
            Sign out
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AuthStepRail step={step === "details" ? 1 : 2} labels={["Your details", "Verify"]} />

      {step === "details" ? (
        <form onSubmit={goOtp} className="space-y-5">
          {error ? (
            <p className="rounded-2xl border border-red-500/25 bg-gradient-to-r from-red-500/15 to-red-500/5 px-4 py-3 text-sm text-red-100 shadow-inner">
              {error}
            </p>
          ) : null}
          <AuthField id="signup-name" label="Full name">
            <input
              id="signup-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              className={authInputClassName()}
              value={fullName}
              onChange={(ev) => {
                setFullName(ev.target.value);
                setError(null);
              }}
            />
          </AuthField>
          <AuthField id="signup-email" label="Email">
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={authInputClassName()}
              value={email}
              onChange={(ev) => {
                setEmail(ev.target.value);
                setError(null);
              }}
            />
          </AuthField>
          <AuthField id="signup-mobile" label="Mobile number" hint="We will text you a one-time code.">
            <input
              id="signup-mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              className={authInputClassName()}
              value={formatPhoneDisplay(mobile)}
              onChange={(ev) => {
                setMobile(ev.target.value);
                setError(null);
              }}
            />
          </AuthField>
          <AuthPrimaryButton>Send code</AuthPrimaryButton>
        </form>
      ) : (
        <form onSubmit={verify} className="space-y-6">
          <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.06] to-transparent px-4 py-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Code sent to</p>
            <p className="mt-1 font-mono text-sm font-medium text-white sm:text-base">{formatPhoneDisplay(digits)}</p>
          </div>

          <div className="space-y-3">
            <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
              Enter code
            </p>
            <OtpSlots
              idPrefix="signup-otp"
              value={otp}
              onChange={setOtp}
              invalid={!!error}
            />
            <p className="text-center text-xs text-zinc-500">
              Preview OTP: <span className="font-mono font-semibold text-[var(--color-hero-gold)]">{DEMO_OTP}</span>
            </p>
            {error ? <p className="text-center text-xs font-medium text-red-300">{error}</p> : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
            <Button
              type="button"
              variant="outline"
              className="w-full rounded-2xl border-white/18 py-3.5 sm:flex-1"
              onClick={() => {
                setStep("details");
                setError(null);
                setOtp("");
              }}
            >
              Edit details
            </Button>
            <AuthPrimaryButton type="submit" className="sm:flex-1">
              Verify & sign up
            </AuthPrimaryButton>
          </div>
        </form>
      )}

      <p className="text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-[var(--color-hero-gold)] underline decoration-[var(--color-hero-gold)]/40 underline-offset-4 transition hover:decoration-[var(--color-hero-gold)]"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
