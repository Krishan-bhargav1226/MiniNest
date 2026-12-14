import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ProductGrid } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { COLLECTIONS, PRICE_RANGES, SORT_OPTIONS, type PriceRangeId, type SortId } from "@/constants/store";
import { products } from "@/data/products";
import { searchProducts } from "@/lib/search";
import { cn } from "@/lib/utils";
import type { CollectionId } from "@/types";
import { FilterPanel, type Filters } from "./components/FilterPanel";

const headerByCollection: Record<CollectionId | "all", { title: string; description: string; tone: "brand" | "peach" | "lilac" | "sky" }> = {
  all: { title: "Shop all little joys", description: "Keychains, accessories and stationery – all in one happy place.", tone: "brand" },
  keychains: { title: "Keychains & charms", description: "Plush buddies and handmade crochet charms for keys, bags and pouches.", tone: "peach" },
  accessories: { title: "Accessories", description: "Scrunchies, hair clips, pin badges and pouches that finish every look.", tone: "lilac" },
  stationery: { title: "Stationery", description: "Pens, notebooks, washi and desk goodies that make studying fun.", tone: "sky" },
};

function readFilters(params: URLSearchParams): Filters & { search: string; sort: SortId } {
  const collection = params.get("collection");
  const price = params.get("price") as PriceRangeId | null;
  const sort = params.get("sort") as SortId | null;
  return {
    collection: COLLECTIONS.some((c) => c.id === collection) ? (collection as CollectionId) : "all",
    categories: params.get("category")?.split(",").filter(Boolean) ?? [],
    price: PRICE_RANGES.some((p) => p.id === price) ? (price as PriceRangeId) : "all",
    max: Number(params.get("max")) || undefined,
    sale: params.get("sale") === "1",
    topRated: params.get("rated") === "1",
    search: params.get("search") ?? "",
    sort: SORT_OPTIONS.some((s) => s.id === sort) ? (sort as SortId) : "featured",
  };
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const filters = readFilters(params);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tabsRef.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [filters.collection]);

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === undefined || value === "" || value === "all") next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  const setFilters = (patch: Partial<Filters>) => {
    const mapped: Record<string, string | undefined> = {};
    if ("collection" in patch) {
      mapped.collection = patch.collection;
      mapped.category = undefined;
    }
    if ("categories" in patch) mapped.category = patch.categories?.join(",");
    if ("price" in patch) {
      mapped.price = patch.price;
      mapped.max = undefined;
    }
    if ("max" in patch) mapped.max = patch.max ? String(patch.max) : undefined;
    if ("sale" in patch) mapped.sale = patch.sale ? "1" : undefined;
    if ("topRated" in patch) mapped.rated = patch.topRated ? "1" : undefined;
    update(mapped);
  };

  const clearAll = () => setParams(filters.collection !== "all" ? { collection: filters.collection } : {}, { replace: true });

  const visible = useMemo(() => {
    let list = filters.search.trim() ? searchProducts(filters.search) : [...products];
    if (filters.collection !== "all") list = list.filter((p) => p.collection === filters.collection);
    if (filters.categories.length) list = list.filter((p) => filters.categories.includes(p.category));
    const range = PRICE_RANGES.find((r) => r.id === filters.price)!;
    list = list.filter((p) => p.price >= range.min && p.price <= range.max);
    if (filters.max) list = list.filter((p) => p.price <= filters.max!);
    if (filters.sale) list = list.filter((p) => p.oldPrice && p.oldPrice > p.price);
    if (filters.topRated) list = list.filter((p) => p.rating >= 4.8);

    switch (filters.sort) {
      case "new":
        return list.sort((a, b) => b.id - a.id);
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "rating":
        return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      default:
        return list.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)) || b.reviews - a.reviews);
    }
  }, [filters.search, filters.collection, filters.categories, filters.price, filters.max, filters.sale, filters.topRated, filters.sort]);

  const chips = [
    ...filters.categories.map((c) => ({
      label: c,
      clear: () => setFilters({ categories: filters.categories.filter((x) => x !== c) }),
    })),
    ...(filters.price !== "all"
      ? [{ label: PRICE_RANGES.find((r) => r.id === filters.price)!.label, clear: () => setFilters({ price: "all" }) }]
      : []),
    ...(filters.max ? [{ label: `Up to ₹${filters.max}`, clear: () => setFilters({ max: undefined }) }] : []),
    ...(filters.sale ? [{ label: "On sale", clear: () => setFilters({ sale: false }) }] : []),
    ...(filters.topRated ? [{ label: "4.8★ & up", clear: () => setFilters({ topRated: false }) }] : []),
    ...(filters.search ? [{ label: `“${filters.search}”`, clear: () => update({ search: undefined }) }] : []),
  ];

  const header = headerByCollection[filters.collection];
  const activeCount = chips.length;

  return (
    <div>
      <PageHeader
        crumbs={[
          { label: "Shop", to: filters.collection !== "all" ? "/shop" : undefined },
          ...(filters.collection !== "all" ? [{ label: header.title }] : []),
        ]}
        title={header.title}
        description={header.description}
        tone={header.tone}
      />

      <div className="container-app mt-6">
        <div ref={tabsRef} role="tablist" aria-label="Collections" className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {[{ id: "all" as const, name: "All" }, ...COLLECTIONS].map((c) => {
            const count = c.id === "all" ? products.length : products.filter((p) => p.collection === c.id).length;
            const active = filters.collection === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilters({ collection: c.id })}
                className={cn(
                  "flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors duration-base",
                  active ? "bg-ink text-white" : "bg-surface text-ink-muted ring-1 ring-line hover:text-ink",
                )}
              >
                {c.name}
                <span className={cn("rounded-full px-2 py-0.5 text-[11px]", active ? "bg-white/20" : "bg-page")}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[250px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-36 rounded-xl border border-line bg-surface p-5 shadow-card">
              <FilterPanel filters={filters} onChange={setFilters} onClear={clearAll} activeCount={activeCount} />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-0 flex-1 basis-56">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-faint" />
                <label htmlFor="shop-search" className="sr-only">
                  Search in shop
                </label>
                <input
                  id="shop-search"
                  type="search"
                  value={filters.search}
                  onChange={(e) => update({ search: e.target.value })}
                  placeholder="Search this collection"
                  className="field rounded-full pl-11"
                />
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-[50px] cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-sm font-extrabold text-ink lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
                {activeCount ? (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] text-white">{activeCount}</span>
                ) : null}
              </button>
              <label className="relative">
                <span className="sr-only">Sort products</span>
                <select
                  value={filters.sort}
                  onChange={(e) => update({ sort: e.target.value === "featured" ? undefined : e.target.value })}
                  className="field h-[50px] cursor-pointer appearance-none rounded-full py-0 pr-10 font-bold"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      Sort: {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              </label>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <p className="mr-2 text-sm font-bold text-ink-muted" aria-live="polite">
                {visible.length} {visible.length === 1 ? "product" : "products"}
              </p>
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[13px] font-extrabold text-brand-dark hover:bg-brand-ring/60"
                  aria-label={`Remove filter ${chip.label}`}
                >
                  {chip.label}
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
              {chips.length > 1 ? (
                <button type="button" onClick={clearAll} className="cursor-pointer text-[13px] font-extrabold text-ink-muted underline-offset-4 hover:text-ink hover:underline">
                  Clear all
                </button>
              ) : null}
            </div>

            <div className="mt-5">
              {visible.length ? (
                <ProductGrid products={visible} className="md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4" />
              ) : (
                <EmptyState
                  icon={Search}
                  title="Nothing matches… yet"
                  description="Try a different search or loosen a filter. New cuties drop every week!"
                  action={<Button onClick={clearAll}>Clear filters</Button>}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] animate-fade-in overflow-y-auto rounded-t-2xl bg-surface p-5 pb-8 shadow-lift">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink/15" aria-hidden />
            <FilterPanel filters={filters} onChange={setFilters} onClear={clearAll} activeCount={activeCount} />
            <Button block size="lg" className="mt-6" onClick={() => setDrawerOpen(false)}>
              Show {visible.length} products
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
