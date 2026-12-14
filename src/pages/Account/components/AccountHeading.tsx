import type { ReactNode } from "react";

type Props = { title: string; description?: ReactNode; action?: ReactNode };

export function AccountHeading({ title, description, action }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold text-ink">{title}</h1>
        {description ? <p className="mt-1 text-[15px] text-ink-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
