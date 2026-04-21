"use client";

import type { ClipboardEvent, KeyboardEvent } from "react";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

type OtpSlotsProps = {
  value: string;
  onChange: (digits: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  idPrefix: string;
};

function charsFrom(digits: string): string[] {
  const d = digits.replace(/\D/g, "").slice(0, 6);
  return Array.from({ length: 6 }, (_, i) => d[i] ?? "");
}

export function OtpSlots({ value, onChange, disabled, invalid, idPrefix }: OtpSlotsProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.replace(/\D/g, "").slice(0, 6);

  const focusAt = useCallback((i: number) => {
    const el = refs.current[Math.max(0, Math.min(5, i))];
    requestAnimationFrame(() => {
      el?.focus();
      el?.select();
    });
  }, []);

  const setDigits = useCallback(
    (next: string) => {
      onChange(next.replace(/\D/g, "").slice(0, 6));
    },
    [onChange],
  );

  const handleChange = useCallback(
    (index: number, raw: string) => {
      const last = raw.replace(/\D/g, "").slice(-1);
      const chars = charsFrom(digits);
      if (last) {
        chars[index] = last;
        const joined = chars.join("");
        setDigits(joined);
        focusAt(index + 1);
      } else {
        chars[index] = "";
        setDigits(chars.join(""));
      }
    },
    [digits, focusAt, setDigits],
  );

  const onKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        const chars = charsFrom(digits);
        if (chars[index]) {
          chars[index] = "";
          setDigits(chars.join(""));
        } else if (index > 0) {
          chars[index - 1] = "";
          setDigits(chars.join(""));
          focusAt(index - 1);
        }
        e.preventDefault();
      }
      if (e.key === "ArrowLeft") {
        focusAt(index - 1);
        e.preventDefault();
      }
      if (e.key === "ArrowRight") {
        focusAt(index + 1);
        e.preventDefault();
      }
    },
    [digits, focusAt, setDigits],
  );

  const onPaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      const text = e.clipboardData.getData("text");
      const next = text.replace(/\D/g, "").slice(0, 6);
      setDigits(next);
      focusAt(Math.min(5, Math.max(0, next.length)));
      e.preventDefault();
    },
    [focusAt, setDigits],
  );

  const slotChars = charsFrom(digits);

  return (
    <div className="flex justify-center gap-2 sm:gap-2.5" role="group" aria-label="One-time code digits">
      {slotChars.map((ch, i) => (
        <input
          key={i}
          id={`${idPrefix}-${i}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          name={i === 0 ? "otp" : undefined}
          maxLength={1}
          disabled={disabled}
          value={ch}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={i === 0 ? onPaste : undefined}
          onFocus={(e) => e.target.select()}
          aria-invalid={invalid || undefined}
          className={cn(
            "h-12 w-10 rounded-xl border text-center font-mono text-lg font-semibold tracking-tight text-white outline-none transition sm:h-14 sm:w-11 sm:text-xl",
            "bg-zinc-950/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
            invalid
              ? "border-red-400/50 ring-2 ring-red-500/25"
              : ch
                ? "border-[var(--color-accent)]/45 ring-2 ring-[var(--color-accent)]/20"
                : "border-white/12 hover:border-white/20",
            "focus-visible:border-[var(--color-accent)]/55 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
            disabled && "opacity-50",
          )}
        />
      ))}
    </div>
  );
}
