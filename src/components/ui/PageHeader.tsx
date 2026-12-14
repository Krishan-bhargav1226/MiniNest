import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Crumb = { label: string; to?: string };

type Props = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: string;
  crumbs?: Crumb[];
  actions?: ReactNode;
  /** Pastel tone for the band behind the header */
  tone?: "brand" | "lilac" | "sky" | "mint" | "sun" | "peach";
  className?: string;
};

const toneBg = {
  brand: "bg-brand-soft",
  lilac: "bg-lilac-soft",
  sky: "bg-sky-soft",
  mint: "bg-mint-soft",
  sun: "bg-sun-soft",
  peach: "bg-peach-soft",
} as const;

/** Rounded pastel band with breadcrumb + title, used at the top of inner pages. */
export function PageHeader({ title, description, eyebrow, crumbs, actions, tone = "brand", className }: Props) {
  return (
    <section className={cn("container-app pt-6", className)}>
      <div className={cn("dotted-bg relative overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-10", toneBg[tone])}>
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-[13px] font-bold text-ink-muted">
              <li>
                <Link to="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1">
                  <ChevronRight className="h-3.5 w-3.5 text-ink-faint" aria-hidden />
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="mt-1 text-3xl font-semibold leading-tight text-ink sm:text-[40px]">{title}</h1>
            {description ? <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{description}</p> : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
