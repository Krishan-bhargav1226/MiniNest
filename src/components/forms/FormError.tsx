import { AlertCircle } from "lucide-react";

/** Form-level error banner (wrong password, duplicate account…). */
export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-2 rounded-lg bg-danger/10 px-4 py-3 text-sm font-bold text-danger">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
