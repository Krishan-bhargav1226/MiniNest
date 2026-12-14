import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  linkTo?: string;
  linkLabel?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  linkTo,
  linkLabel = "View all",
  align = "left",
  className,
}: Props) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-7 flex flex-col gap-4 sm:mb-9",
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn(centered && "max-w-2xl")}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="mt-2 text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h2>
        {description ? <p className="mt-2 text-[15px] text-ink-muted">{description}</p> : null}
      </div>
      {linkTo ? (
        <Link
          to={linkTo}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-brand hover:text-brand-dark"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-base group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
