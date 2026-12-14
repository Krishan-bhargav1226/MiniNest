import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { SUPPORT_EMAIL } from "@/constants/store";

export type PolicySection = { id: string; title: string; content: ReactNode };

type Props = {
  title: string;
  description: string;
  updated: string;
  tone?: "brand" | "lilac" | "sky" | "mint" | "sun" | "peach";
  sections: PolicySection[];
};

const related = [
  { to: "/shipping-policy", label: "Shipping" },
  { to: "/return-policy", label: "Returns & refunds" },
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
];

/** Shared layout for policy pages: header, sticky table of contents and readable sections. */
export function PolicyPage({ title, description, updated, tone = "sky", sections }: Props) {
  return (
    <div>
      <PageHeader title={title} description={description} eyebrow={`Last updated ${updated}`} crumbs={[{ label: title }]} tone={tone} />

      <div className="container-app grid gap-8 py-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <nav aria-label="On this page">
            <p className="mb-3 hidden text-xs font-extrabold uppercase tracking-wider text-ink-faint lg:block">On this page</p>
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:flex-col lg:gap-1">
              {sections.map((section) => (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className="block rounded-full bg-surface px-4 py-2 text-sm font-bold text-ink-muted ring-1 ring-line hover:text-ink lg:rounded-md lg:bg-transparent lg:px-3 lg:ring-0 lg:hover:bg-ink/5"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 hidden rounded-xl bg-surface p-4 shadow-card ring-1 ring-line lg:block">
            <p className="text-xs font-extrabold uppercase tracking-wider text-ink-faint">Other policies</p>
            <ul className="mt-2 space-y-1">
              {related.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm font-bold text-brand hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="prose-policy min-w-0 max-w-3xl rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10 [&>section:first-child>h2]:mt-0">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-40">
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}
          <div className="mt-10 flex flex-col gap-3 rounded-xl bg-brand-soft p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="!mt-0 font-bold !text-ink">Still have a question? We're happy to help.</p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-5 text-sm font-extrabold text-brand shadow-card"
            >
              <Mail className="h-4 w-4" /> {SUPPORT_EMAIL}
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
