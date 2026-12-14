import { cn } from "@/lib/utils";

const levels = [
  { label: "Too weak", bar: "bg-danger", text: "text-danger" },
  { label: "Okay", bar: "bg-warning", text: "text-warning" },
  { label: "Good", bar: "bg-sky", text: "text-sky" },
  { label: "Strong", bar: "bg-success", text: "text-success" },
];

const score = (value: string) =>
  [value.length >= 8, /[A-Za-z]/.test(value) && /\d/.test(value), /[A-Z]/.test(value) && /[a-z]/.test(value), /[^A-Za-z0-9]/.test(value) || value.length >= 12].filter(
    Boolean,
  ).length;

export function PasswordStrength({ value }: { value: string }) {
  if (!value) return null;
  const points = score(value);
  const level = levels[Math.max(0, points - 1)];
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1.5">
        {levels.map((_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < points ? level.bar : "bg-ink/10")} />
        ))}
      </div>
      <p className={cn("mt-1 text-xs font-extrabold", level.text)}>{level.label}</p>
    </div>
  );
}
