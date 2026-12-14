import type { ReactNode } from "react";
import { useField } from "formik";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { name: string; children: ReactNode; className?: string };

export function CheckboxField({ name, children, className }: Props) {
  const [field, meta] = useField<boolean>({ name, type: "checkbox" });
  const error = meta.touched && meta.error ? meta.error : undefined;

  return (
    <div className={className}>
      <label className="group flex cursor-pointer items-start gap-3 text-sm text-ink-muted">
        <input
          type="checkbox"
          name={field.name}
          checked={Boolean(field.checked)}
          onChange={field.onChange}
          onBlur={field.onBlur}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={cn(
            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-ink/20 bg-surface text-white transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-brand-ring",
            field.checked && "border-brand bg-brand",
          )}
        >
          {field.checked ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
        </span>
        <span>{children}</span>
      </label>
      {error ? <p className="mt-1.5 text-[13px] font-semibold text-danger">{error}</p> : null}
    </div>
  );
}
