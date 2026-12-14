import { useField } from "formik";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  label: string;
  options: string[] | { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  className?: string;
};

export function SelectField({ name, label, options, placeholder, required, className }: Props) {
  const [field, meta] = useField<string>(name);
  const error = meta.touched && meta.error ? meta.error : undefined;
  const id = `field-${name}`;
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-ink">
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </label>
      <div className="relative">
        <select
          id={id}
          {...field}
          value={field.value ?? ""}
          aria-invalid={Boolean(error) || undefined}
          className={cn("field cursor-pointer appearance-none pr-10", !field.value && "text-ink-faint", error && "field-error")}
        >
          <option value="" disabled>
            {placeholder ?? `Select ${label.toLowerCase()}`}
          </option>
          {items.map((item) => (
            <option key={item.value} value={item.value} className="text-ink">
              {item.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
      </div>
      {error ? <p className="mt-1.5 text-[13px] font-semibold text-danger">{error}</p> : null}
    </div>
  );
}
