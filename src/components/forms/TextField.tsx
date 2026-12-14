import { useState, type ReactNode } from "react";
import { useField } from "formik";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "password" | "date" | "number";
  placeholder?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  inputMode?: "numeric" | "tel" | "email" | "text";
  autoComplete?: string;
  icon?: ReactNode;
  className?: string;
  /** Strip non-digits as the user types (phone, PIN, OTP). */
  digitsOnly?: boolean;
  /** Reformat the raw input before it is stored (card number, expiry). */
  format?: (value: string) => string;
};

/** Formik-bound input with label, error and optional leading icon. */
export function TextField({
  name,
  label,
  type = "text",
  hint,
  required,
  multiline,
  rows = 3,
  icon,
  className,
  digitsOnly,
  format,
  ...rest
}: Props) {
  const [field, meta, helpers] = useField<string>(name);
  const [reveal, setReveal] = useState(false);
  const error = meta.touched && meta.error ? meta.error : undefined;
  const id = `field-${name}`;
  const inputType = type === "password" && reveal ? "text" : type;

  const shared = {
    id,
    ...field,
    value: field.value ?? "",
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    className: cn("field", icon && "pl-11", type === "password" && "pr-12", error && "field-error"),
    ...rest,
  };

  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-ink">
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </label>
      <div className="relative">
        {icon ? (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint">
            {icon}
          </span>
        ) : null}
        {multiline ? (
          <textarea {...shared} rows={rows} className={cn(shared.className, "resize-none")} />
        ) : (
          <input
            {...shared}
            type={inputType}
            onChange={(event) => {
              if (format) helpers.setValue(format(event.target.value));
              else if (digitsOnly) helpers.setValue(event.target.value.replace(/\D/g, ""));
              else field.onChange(event);
            }}
          />
        )}
        {type === "password" ? (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-faint hover:bg-ink/5 hover:text-ink"
          >
            {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-semibold text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
