import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "soft" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  block?: boolean;
  className?: string;
};

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & { to?: undefined };
type LinkProps = BaseProps & { to: string; state?: unknown; "aria-label"?: string };

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-brand hover:bg-brand-dark",
  dark: "bg-ink text-white hover:bg-ink/90",
  outline: "border-2 border-ink/15 bg-surface text-ink hover:border-ink/30 hover:bg-page",
  soft: "bg-brand-soft text-brand-dark hover:bg-brand-ring/60",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  danger: "bg-danger/10 text-danger hover:bg-danger/15",
};

const sizes: Record<Size, string> = {
  sm: "min-h-[38px] px-4 text-sm rounded-full",
  md: "min-h-[46px] px-5 text-[15px] rounded-full",
  lg: "min-h-[54px] px-7 text-base rounded-full",
};

const base =
  "inline-flex cursor-pointer select-none items-center justify-center gap-2 font-extrabold transition-all duration-base active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

export function Button(props: ButtonProps | LinkProps) {
  const { children, variant = "primary", size = "md", loading, block, className } = props;
  const classes = cn(base, variants[variant], sizes[size], block && "w-full", className);

  if (props.to !== undefined) {
    return (
      <Link to={props.to} state={props.state} className={classes} aria-label={props["aria-label"]}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    loading: _loading,
    block: _block,
    className: _className,
    children: _children,
    type = "button",
    disabled,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
