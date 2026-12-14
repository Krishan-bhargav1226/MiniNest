import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { PRICE_RANGES, type PriceRangeId } from "@/constants/store";
import { categoriesByCollection, products } from "@/data/products";
import { cn } from "@/lib/utils";
import type { CollectionId } from "@/types";

export type Filters = {
  collection: CollectionId | "all";
  categories: string[];
  price: PriceRangeId;
  max?: number;
  sale: boolean;
  topRated: boolean;
};

type Props = {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onClear: () => void;
  activeCount: number;
};

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5 first-of-type:border-0 first-of-type:pt-0">
      <legend className="mb-3 text-xs font-extrabold uppercase tracking-wider text-ink-faint">{title}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

function Option({
  checked,
  onClick,
  children,
  round,
  count,
}: {
  checked: boolean;
  onClick: () => void;
  children: ReactNode;
  round?: boolean;
  count?: number;
}) {
  return (
    <button
      type="button"
      role={round ? "radio" : "checkbox"}
      aria-checked={checked}
      onClick={onClick}
      className="flex min-h-[40px] w-full cursor-pointer items-center gap-3 rounded-md px-2 text-left text-[15px] font-bold text-ink-muted transition-colors hover:bg-page hover:text-ink"
    >
      <span
        aria-hidden
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center border-2 transition-colors",
          round ? "rounded-full" : "rounded-md",
          checked ? "border-brand bg-brand text-white" : "border-ink/20 bg-surface",
        )}
      >
        {checked ? round ? <span className="h-2 w-2 rounded-full bg-white" /> : <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
      </span>
      <span className={cn("flex-1", checked && "text-ink")}>{children}</span>
      {count !== undefined ? <span className="text-xs text-ink-faint">{count}</span> : null}
    </button>
  );
}

export function FilterPanel({ filters, onChange, onClear, activeCount }: Props) {
  const categories =
    filters.collection === "all"
      ? Object.values(categoriesByCollection).flat()
      : categoriesByCollection[filters.collection];

  const toggleCategory = (category: string) =>
    onChange({
      categories: filters.categories.includes(category)
        ? filters.categories.filter((c) => c !== category)
        : [...filters.categories, category],
    });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink">Filters</h2>
        {activeCount ? (
          <button type="button" onClick={onClear} className="cursor-pointer text-sm font-extrabold text-brand hover:text-brand-dark">
            Reset
          </button>
        ) : null}
      </div>

      <Group title="Category">
        {categories.map((category) => (
          <Option
            key={category}
            checked={filters.categories.includes(category)}
            onClick={() => toggleCategory(category)}
            count={products.filter((p) => p.category === category).length}
          >
            {category}
          </Option>
        ))}
      </Group>

      <Group title="Price">
        {PRICE_RANGES.map((range) => (
          <Option
            key={range.id}
            round
            checked={filters.price === range.id && !filters.max}
            onClick={() => onChange({ price: range.id })}
          >
            {range.label}
          </Option>
        ))}
      </Group>

      <Group title="More">
        <Option checked={filters.sale} onClick={() => onChange({ sale: !filters.sale })}>
          On sale
        </Option>
        <Option checked={filters.topRated} onClick={() => onChange({ topRated: !filters.topRated })}>
          Rated 4.8★ & up
        </Option>
      </Group>
    </div>
  );
}
