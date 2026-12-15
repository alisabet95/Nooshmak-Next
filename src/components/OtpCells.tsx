"use client";

import { useRef, useEffect, KeyboardEvent, ClipboardEvent } from "react";

interface OtpCellsProps {
  value: string[]; // array of length `length`
  onChange: (next: string[]) => void;
  length?: number;
  error?: boolean;
  autoFocus?: boolean;
}

/** Convert Persian (۰-۹) and Arabic-Indic (٠-٩) digits to ASCII 0-9. */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export default function OtpCells({
  value,
  onChange,
  length = 4,
  error = false,
  autoFocus = true,
}: OtpCellsProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (autoFocus) inputsRef.current[0]?.focus();
  }, [autoFocus]);

  const focusIndex = (i: number) => {
    const el = inputsRef.current[i];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const handleChange = (index: number, raw: string) => {
    const cleaned = normalizeDigits(raw).replace(/\D/g, "");
    if (!cleaned) {
      const next = [...value];
      next[index] = "";
      onChange(next);
      return;
    }
    const next = [...value];
    for (let k = 0; k < cleaned.length && index + k < length; k++) {
      next[index + k] = cleaned[k];
    }
    onChange(next);
    focusIndex(Math.min(index + cleaned.length, length - 1));
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...value];
      if (next[index]) {
        next[index] = "";
        onChange(next);
      } else if (index > 0) {
        next[index - 1] = "";
        onChange(next);
        focusIndex(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      focusIndex(index - 1);
      e.preventDefault();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      focusIndex(index + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = normalizeDigits(e.clipboardData.getData("text"))
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(length).fill("");
    for (let k = 0; k < pasted.length; k++) next[k] = pasted[k];
    onChange(next);
    focusIndex(Math.min(pasted.length, length - 1));
  };

  return (
    <div
      className="vault__pin"
      dir="ltr"
      role="group"
      aria-label="Password digits"
    >
      {Array.from({ length }).map((_, i) => {
        const filled = Boolean(value[i]);
        const isActive = value.findIndex((d) => !d) === i;
        return (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            value={value[i] ?? ""}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            aria-label={`Digit ${i + 1}`}
            className={`vault__cell
              ${error ? "vault__cell--error" : ""}
              ${filled ? "vault__cell--filled" : ""}
              ${isActive && !error ? "vault__cell--active" : ""}
            `}
          />
        );
      })}
    </div>
  );
}
