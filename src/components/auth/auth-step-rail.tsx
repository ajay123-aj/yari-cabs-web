import { cn } from "@/lib/utils";

type AuthStepRailProps = {
  step: 1 | 2;
  labels: readonly [string, string];
};

function StepCircle({ n, label, step }: { n: 1 | 2; label: string; step: 1 | 2 }) {
  const active = step === n;
  const done = step > n;
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition sm:h-10 sm:w-10 sm:text-sm",
          active &&
            "bg-gradient-to-b from-[var(--color-accent)] to-[#e85a18] text-white shadow-[0_0_28px_-6px_rgba(255,107,33,0.85)] ring-2 ring-white/15",
          done && !active && "bg-[var(--color-hero-gold)]/20 text-[var(--color-hero-gold)] ring-1 ring-[var(--color-hero-gold)]/40",
          !active && !done && "border border-white/12 bg-white/[0.04] text-zinc-500",
        )}
      >
        {done ? "✓" : n}
      </span>
      <span
        className={cn(
          "w-full px-1 text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] sm:text-[11px]",
          active ? "text-white" : "text-zinc-500",
        )}
      >
        {label}
      </span>
    </div>
  );
}

export function AuthStepRail({ step, labels }: AuthStepRailProps) {
  return (
    <div className="mb-8 flex items-start gap-2 sm:gap-3">
      <StepCircle n={1} label={labels[0]} step={step} />
      <div
        className={cn(
          "mt-[1.125rem] h-px min-w-[2rem] flex-1 rounded-full sm:mt-5 sm:min-w-[3rem]",
          step >= 2
            ? "bg-gradient-to-r from-[var(--color-accent)]/55 to-[var(--color-hero-gold)]/35"
            : "bg-white/10",
        )}
        aria-hidden
      />
      <StepCircle n={2} label={labels[1]} step={step} />
    </div>
  );
}
