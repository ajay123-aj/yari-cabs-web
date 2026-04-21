import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export function AuthField({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400"
      >
        <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]/80 shadow-[0_0_10px_rgba(255,107,33,0.5)]" aria-hidden />
        {label}
      </label>
      {children}
      {hint && !error ? <p className="text-xs leading-relaxed text-zinc-500">{hint}</p> : null}
      {error ? <p className="text-xs font-medium text-red-300">{error}</p> : null}
    </div>
  );
}

export function authInputClassName(extra?: string) {
  return cn(
    "w-full rounded-2xl border border-white/[0.1] bg-black/35 px-4 py-3.5 text-[0.95rem] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] outline-none transition placeholder:text-zinc-600",
    "hover:border-white/[0.16] hover:bg-black/40",
    "focus:border-[var(--color-accent)]/45 focus:bg-black/45 focus:shadow-[0_0_0_3px_rgba(255,107,33,0.12),inset_0_1px_0_rgba(255,255,255,0.08)]",
    extra,
  );
}

export function AuthPrimaryButton({
  className,
  type = "submit",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[var(--color-accent)] to-[#e85a18] py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white transition",
        "auth-cta-glow hover:brightness-110 active:brightness-95 disabled:pointer-events-none disabled:opacity-50",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
        className,
      )}
      {...props}
    />
  );
}
