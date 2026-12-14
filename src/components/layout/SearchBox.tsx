import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { inr } from "@/lib/money";
import { searchProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

const POPULAR = ["Keychain", "Scrunchie", "Notebook", "Gel pens", "Pouch"];

type Props = { className?: string; autoFocus?: boolean; onDone?: () => void };

/** Header search with live product suggestions. */
export function SearchBox({ className, autoFocus, onDone }: Props) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const results = useMemo(() => searchProducts(query).slice(0, 5), [query]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
    setQuery("");
    onDone?.();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (active >= 0 && results[active]) return go(`/product/${results[active].id}`);
    const q = query.trim();
    go(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <form onSubmit={submit} role="search">
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search products
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-faint" />
        <input
          id={`${listId}-input`}
          type="search"
          value={query}
          autoFocus={autoFocus}
          autoComplete="off"
          placeholder="Search keychains, scrunchies, notebooks…"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((i) => Math.min(results.length - 1, i + 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((i) => Math.max(-1, i - 1));
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          className="h-12 w-full rounded-full border-2 border-transparent bg-page pl-11 pr-11 text-[15px] font-semibold text-ink outline-none transition-colors placeholder:font-medium placeholder:text-ink-faint focus:border-brand-ring focus:bg-surface"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-faint hover:bg-ink/5 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </form>

      {open ? (
        <div
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+8px)] z-50 animate-fade-in overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-lift"
        >
          {!query.trim() ? (
            <div className="p-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-ink-faint">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => go(`/shop?search=${encodeURIComponent(term)}`)}
                    className="cursor-pointer rounded-full bg-page px-3.5 py-1.5 text-sm font-bold text-ink-muted hover:bg-brand-soft hover:text-brand-dark"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <>
              {results.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(`/product/${product.id}`)}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-left",
                    index === active ? "bg-page" : "hover:bg-page",
                  )}
                >
                  <img src={product.image} alt="" className="h-12 w-12 rounded-md object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-1 text-sm font-extrabold text-ink">{product.name}</span>
                    <span className="text-xs text-ink-faint">{product.category}</span>
                  </span>
                  <span className="text-sm font-extrabold text-ink">{inr(product.price)}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => go(`/shop?search=${encodeURIComponent(query.trim())}`)}
                className="mt-1 w-full cursor-pointer rounded-lg p-2.5 text-center text-sm font-extrabold text-brand hover:bg-brand-soft"
              >
                See all results for “{query.trim()}”
              </button>
            </>
          ) : (
            <p className="p-4 text-center text-sm text-ink-muted">
              No matches for “{query.trim()}”. Try “keychain” or “pens”.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
