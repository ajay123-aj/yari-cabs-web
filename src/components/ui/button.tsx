import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-white/10 bg-gradient-to-b from-[var(--color-accent)] to-[#e85a18] text-white shadow-lg shadow-black/25 hover:brightness-110 active:brightness-95",
  secondary:
    "border border-white/15 bg-white/[0.08] text-white backdrop-blur-md hover:bg-white/[0.12]",
  ghost: "text-zinc-400 hover:bg-white/[0.06] hover:text-white",
  outline:
    "border border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/[0.06]",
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
        "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
