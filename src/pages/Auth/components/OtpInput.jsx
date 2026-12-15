import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Six separate boxes that behave like one input (typing, backspace, arrows, paste). */
export function OtpInput({ value, onChange, length = 6, invalid }) {
  const refs = useRef([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  const focus = (index) => refs.current[Math.max(0, Math.min(length - 1, index))]?.focus();

  const setDigit = (index, digit) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join("").slice(0, length));
  };

  const handleKey = (index, event) => {
    if (event.key === "Backspace" && !digits[index]) {
      event.preventDefault();
      setDigit(index - 1, "");
      focus(index - 1);
    } else if (event.key === "ArrowLeft") focus(index - 1);
    else if (event.key === "ArrowRight") focus(index + 1);
  };

  const handlePaste = (event) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    onChange(pasted);
    focus(pasted.length);
  };

  return (
    <div className="flex justify-between gap-2" role="group" aria-label="One-time code">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Digit ${index + 1}`}
          aria-invalid={invalid || undefined}
          onChange={(e) => {
            const d = e.target.value.replace(/\D/g, "").slice(-1);
            setDigit(index, d);
            if (d) focus(index + 1);
          }}
          onKeyDown={(e) => handleKey(index, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cn(
            "h-14 w-full min-w-0 rounded-lg border-2 bg-surface text-center font-display text-2xl font-semibold text-ink outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand-ring sm:h-16",
            invalid ? "border-danger" : digit ? "border-brand/50" : "border-line-strong",
          )}
        />
      ))}
    </div>
  );
}
