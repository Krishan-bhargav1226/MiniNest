import { Link } from "react-router-dom";
import { APP_NAME, APP_TAGLINE } from "@/constants/store";
import { cn } from "@/lib/utils";

/** Heart-shaped key tag – the MiniNest mark. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-10 w-10", className)} aria-hidden>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="rgb(var(--color-primary))" />
      <circle cx="24" cy="11.5" r="3.2" fill="none" stroke="#fff" strokeWidth="2.6" />
      <path
        d="M24 37.5c-6.8-4.4-11-8.3-11-13.1 0-3.2 2.4-5.6 5.4-5.6 2.4 0 4.2 1.3 5.6 3.3 1.4-2 3.2-3.3 5.6-3.3 3 0 5.4 2.4 5.4 5.6 0 4.8-4.2 8.7-11 13.1z"
        fill="#fff"
      />
      <circle cx="31.5" cy="25" r="2" fill="rgb(var(--color-sun-soft))" />
    </svg>
  );
}

export function BrandLogo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("flex shrink-0 items-center gap-2.5", className)} aria-label={`${APP_NAME} home`}>
      <BrandMark />
      <span className="leading-none">
        <span className={cn("block font-display text-[22px] font-semibold", light ? "text-white" : "text-ink")}>
          {APP_NAME}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-[10px] font-extrabold uppercase tracking-[0.2em]",
            light ? "text-brand-ring" : "text-brand",
          )}
        >
          {APP_TAGLINE}
        </span>
      </span>
    </Link>
  );
}
