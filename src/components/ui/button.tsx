import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

/** Gradient + shine + ember shadow (no radius / vertical padding — compose per layout). */
const primaryEmberSurface = cn(
  "relative isolate inline-flex items-center justify-center overflow-hidden px-6",
  "border border-white/25 bg-gradient-to-b from-[#ff9354] via-[var(--color-accent)] to-[#c94e0f]",
  "font-bold uppercase text-white",
  "shadow-[0_4px_28px_-6px_rgba(255,107,33,0.55),0_1px_0_rgba(255,255,255,0.28)_inset,0_-1px_0_rgba(0,0,0,0.15)_inset]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/25 before:via-transparent before:to-transparent before:opacity-50",
  "transition-all duration-300 ease-out",
  "hover:-translate-y-0.5 hover:border-white/35 hover:shadow-[0_10px_40px_-8px_rgba(255,107,33,0.65),0_1px_0_rgba(255,255,255,0.35)_inset] hover:brightness-[1.04]",
  "active:translate-y-0 active:scale-[0.98] active:brightness-[0.96]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
);

/** Marketing pill CTA — use on `<Link>`. */
export const primaryCtaClassName = cn("rounded-full py-2.5 text-xs tracking-[0.18em]", primaryEmberSurface);

/** Auth / wide forms: same ember + `auth-cta-glow` in globals. */
export const primaryEmberFormClassName = cn(
  "w-full rounded-2xl py-3.5 text-sm tracking-[0.12em] auth-cta-glow",
  primaryEmberSurface,
);

const variants: Record<ButtonVariant, string> = {
  primary: primaryCtaClassName,
  secondary: cn(
    "relative isolate w-auto overflow-hidden rounded-full border border-white/18 px-6 py-2.5",
    "bg-gradient-to-b from-white/[0.14] to-white/[0.04] text-sm font-semibold text-white backdrop-blur-xl",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_32px_-12px_rgba(0,0,0,0.5)]",
    "transition-all duration-300 hover:border-white/28 hover:from-white/[0.18] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_40px_-16px_rgba(0,0,0,0.55)]",
    "active:scale-[0.98]",
  ),
  ghost: cn(
    "w-auto rounded-full px-4 py-2 text-sm font-medium text-zinc-400 transition-colors duration-200",
    "hover:bg-white/[0.07] hover:text-white active:bg-white/[0.04]",
  ),
  outline: cn(
    "relative isolate w-auto overflow-hidden rounded-full border border-white/22 px-6 py-2.5",
    "bg-gradient-to-b from-white/[0.09] to-white/[0.02] text-sm font-semibold text-white backdrop-blur-md",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_24px_-10px_rgba(0,0,0,0.45)]",
    "transition-all duration-300",
    "hover:border-[var(--color-hero-gold)]/50 hover:from-[var(--color-hero-gold)]/[0.12] hover:to-white/[0.04]",
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_28px_-8px_rgba(201,168,106,0.22)]",
    "active:scale-[0.98]",
  ),
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 disabled:pointer-events-none disabled:opacity-45 disabled:saturate-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
