import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; description?: ReactNode };

export function AuthHeading({ icon, title, description }: Props) {
  return (
    <div className="mb-8">
      <span className="sticker grid h-14 w-14 place-items-center rounded-lg bg-brand-soft text-brand shadow-clay [--tilt:-6deg]">
        {icon}
      </span>
      <h1 className="mt-5 text-3xl font-semibold text-ink sm:text-[34px]">{title}</h1>
      {description ? <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{description}</p> : null}
    </div>
  );
}
