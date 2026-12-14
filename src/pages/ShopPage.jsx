import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

const CATEGORIES = ["All", "Keychains", "Stationery", "Pens", "Pouches"];
const PRICE_RANGES = ["All", "Below ₹100", "₹100–₹200", "Above ₹200"];

function ProductCard({
  product,
  isWishlisted,
  isAdded,
  onNavigate,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[22px] border border-[#EAE6DD] bg-[#F4F2EC] shadow-[0_8px_28px_rgba(32,42,80,0.04)] transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-[#D9B979]/60 group-hover:shadow-[0_22px_48px_rgba(32,42,80,0.12)]">
        <button
          type="button"
          onClick={() => onNavigate(`/product/${product.id}`)}
          className="block h-full w-full cursor-pointer focus:outline-none"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </button>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202A50]/35 via-transparent to-black/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span
          className={`pointer-events-none absolute left-3.5 top-3.5 rounded-full px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1.4px] backdrop-blur-md transition-colors ${
            product.offer
              ? "bg-[#202A50]/95 text-white shadow-[0_6px_16px_rgba(32,42,80,0.22)]"
              : "border border-white/70 bg-white/90 text-[#202A50] shadow-sm"
          }`}
        >
          {product.offer ? "Special Edition" : "MiniNest Select"}
        </span>

        <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onToggleWishlist(product)}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/90 backdrop-blur-md shadow-[0_6px_16px_rgba(32,42,80,0.12)] transition-all duration-300 hover:scale-110 ${
              isWishlisted
                ? "text-[#B18A47]"
                : "text-[#202A50] hover:text-[#B18A47]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                // d="M12 20.5s-7.5-4.8-9.5-9.2C1.1 8.1 3.1 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.7 0 5.7 3.6 4.3 6.8-2 4.4-9.5 9.2-9.5 9.2z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/product/${product.id}`)}
            aria-label={`Quick view ${product.name}`}
            className="hidden h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#202A50] opacity-0 backdrop-blur-md shadow-[0_6px_16px_rgba(32,42,80,0.12)] transition-all duration-300 hover:scale-110 hover:bg-[#202A50] hover:text-white group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"
              />
              <circle cx="12" cy="12" r="2.75" />
            </svg>
          </button>
        </div>

        <div className="absolute inset-x-3.5 bottom-3.5 hidden translate-y-3 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[10px] font-semibold uppercase tracking-[1.8px] shadow-[0_12px_24px_rgba(32,42,80,0.28)] backdrop-blur-md transition-all duration-300 ${
              isAdded
                ? "bg-[#B18A47] text-white"
                : "bg-[#202A50]/95 text-white hover:bg-[#2D3B6E]"
            }`}
          >
            <span>{isAdded ? "Added to bag" : "Add to bag"}</span>
            {isAdded ? (
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <span className="text-sm leading-none text-[#D9B979]">+</span>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-[10px] font-semibold uppercase tracking-[1.6px] text-[#96938B]">
              {product.category || "Collection"}
            </span>

            {product.rating && (
              <>
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#CFCAC0]" />
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#A58A4E]">
                  <svg viewBox="0 0 20 20" className="h-3 w-3 fill-[#B18A47]">
                    <path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8L10 1.5z" />
                  </svg>
                  {product.rating}
                </span>
              </>
            )}
          </div>

          <span className="shrink-0 rounded-full border border-[#E6E1D6] bg-[#FAF9F6] px-3 py-1 text-xs font-semibold tabular-nums text-[#202A50] transition-colors duration-300 group-hover:border-[#202A50] group-hover:bg-[#202A50] group-hover:text-white">
            ₹{product.price}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate(`/product/${product.id}`)}
            className="min-w-0 truncate text-left font-serif text-[18px] leading-snug text-[#202A50] transition-colors duration-300 group-hover:text-[#B18A47] sm:text-[20px]"
          >
            {product.name}
          </button>

          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 shrink-0 text-[#B18A47] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 14L14 6M8 6h6v6"
            />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[10px] font-semibold uppercase tracking-[1.6px] transition-colors sm:hidden ${
            isAdded
              ? "bg-[#B18A47] text-white"
              : "bg-[#202A50] text-white active:bg-[#303D6B]"
          }`}
        >
          {isAdded ? "Added ✓" : "Add to bag +"}
        </button>

        <div className="relative mt-4 h-px w-full overflow-hidden bg-[#EDEBE6]">
          <div className="h-full w-0 bg-[#B18A47] transition-all duration-500 ease-out group-hover:w-full" />
        </div>
      </div>
    </article>
  );
}

function Shop() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [price, setPrice] = useState("All");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);
  const addedTimerRef = useRef(null);

  const visibleProducts = useMemo(() => {
    let data = [...products];

    if (category !== "All") {
      data = data.filter(
        (product) => product.category?.toLowerCase() === category.toLowerCase(),
      );
    }

    if (search.trim()) {
      data = data.filter((product) =>
        product.name?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (price === "Below ₹100") {
      data = data.filter((product) => Number(product.price) < 100);
    } else if (price === "₹100–₹200") {
      data = data.filter(
        (product) =>
          Number(product.price) >= 100 && Number(product.price) <= 200,
      );
    } else if (price === "Above ₹200") {
      data = data.filter((product) => Number(product.price) > 200);
    }

    if (sort === "low") {
      data.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "high") {
      data.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === "rating") {
      data.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    return data;
  }, [category, search, price, sort]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProduct(product.id);

    if (addedTimerRef.current) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setAddedProduct(null);
    }, 1600);
  };

  return (
    <main className="min-h-screen bg-white text-[#202A50]">
      <section className="mx-auto max-w-[1440px] px-5 pt-8 sm:px-10 lg:px-16 lg:pt-12">
        <div className="flex items-center gap-2 text-[9px] uppercase tracking-[2px] text-[#99958E]">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#202A50]">Shop</span>
        </div>

        <div className="mt-12 grid gap-7 border-b border-[#E9E6DF] pb-12 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[4px] text-[#B18A47]">
              The MiniNest Collection
            </p>

            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl lg:text-[88px]">
              Everyday
              <br />
              <span className="italic text-[#B18A47]">treasures.</span>
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-[330px] text-[13px] leading-7 text-[#898780]">
              A considered collection of charming accessories and everyday
              essentials. Little discoveries, thoughtfully chosen.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B18A47]" />
              <span className="text-[9px] uppercase tracking-[2.5px]">
                Discover something lovely
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pt-9 sm:px-10 lg:px-16">
        <div className="grid overflow-hidden bg-[#F2F1ED] md:grid-cols-2">
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16 lg:py-16">
            <span className="text-[9px] uppercase tracking-[3px] text-[#B18A47]">
              The Little Things Edit
            </span>

            <h2 className="mt-5 max-w-[390px] font-serif text-4xl leading-[1.15] sm:text-5xl">
              Made to make
              <br />
              <span className="italic">you smile.</span>
            </h2>

            <p className="mt-5 max-w-[310px] text-xs leading-6 text-[#85827C]">
              Find the little details that add personality to your everyday.
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory("All");
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="mt-8 w-fit border-b border-[#202A50] pb-2 text-[9px] font-semibold uppercase tracking-[2px] transition hover:border-[#B18A47] hover:text-[#B18A47]"
            >
              Explore all products ↗
            </button>
          </div>

          <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden bg-[#E8E6E0] p-7 sm:min-h-[370px]">
            <div className="absolute h-64 w-64 rounded-full border border-[#B18A47]/30" />
            <div className="absolute h-48 w-48 rounded-full border border-[#B18A47]/30" />

            <div className="relative grid grid-cols-2 gap-3">
              <div className="flex h-28 w-28 items-center justify-center bg-white shadow-sm sm:h-36 sm:w-36">
                <span className="font-serif text-4xl text-[#B18A47]">M.</span>
              </div>

              <div className="mt-7 flex h-28 w-28 items-center justify-center bg-[#F8F7F3] shadow-sm sm:h-36 sm:w-36">
                <span className="font-serif text-4xl italic text-[#202A50]">
                  01
                </span>
              </div>

              <div className="flex h-28 w-28 items-center justify-center bg-[#F8F7F3] shadow-sm sm:h-36 sm:w-36">
                <span className="font-serif text-4xl italic text-[#202A50]">
                  02
                </span>
              </div>

              <div className="flex h-28 w-28 items-center justify-center bg-white shadow-sm sm:h-36 sm:w-36">
                <span className="font-serif text-4xl text-[#B18A47]">✳</span>
              </div>
            </div>

            <span className="absolute bottom-5 right-5 text-[8px] uppercase tracking-[3px] text-[#77746D]">
              MiniNest Studio
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-5 border-b border-[#E9E8E4] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] uppercase tracking-[3px] text-[#B18A47]">
              Find your favourite
            </p>

            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
              Shop by collection
            </h2>
          </div>

          <p className="text-[9px] uppercase tracking-[2px] text-[#99958E]">
            Choose your little world
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4 py-6">
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              className={`border-b pb-2 text-[10px] uppercase tracking-[1.7px] transition ${
                category === item
                  ? "border-[#B18A47] text-[#202A50]"
                  : "border-transparent text-[#99958E] hover:border-[#B18A47] hover:text-[#202A50]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section
        id="products"
        className="bg-[#FCFCFA] px-5 py-16 sm:px-10 lg:px-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E9E6DF] pb-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#B18A47]" />
                <p className="text-[9px] font-semibold uppercase tracking-[3px] text-[#A58A4E]">
                  Carefully selected for you
                </p>
              </div>

              <h2 className="mt-4 font-serif text-4xl tracking-tight text-[#202A50] sm:text-5xl">
                The collection<span className="text-[#B18A47]">.</span>
              </h2>

              <p className="mt-3 text-xs text-[#929087]">
                Discover little things that make every day special.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-[#E5E1D8] bg-white px-4 py-2 transition focus-within:border-[#B18A47]">
                <svg
                  viewBox="0 0 20 20"
                  className="mr-2 h-3.5 w-3.5 text-[#A58A4E]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="9" cy="9" r="6" />
                  <path strokeLinecap="round" d="M13.5 13.5L17 17" />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-36 bg-transparent text-xs text-[#202A50] outline-none placeholder:text-[#AAA69E] sm:w-44"
                />
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`rounded-full border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[1.5px] transition ${
                  filtersOpen || price !== "All"
                    ? "border-[#202A50] bg-[#202A50] text-white"
                    : "border-[#E5E1D8] bg-white text-[#202A50] hover:border-[#B18A47]"
                }`}
              >
                Filter {filtersOpen ? "−" : "+"}
              </button>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="rounded-full border border-[#E5E1D8] bg-white px-4 py-2.5 text-[11px] font-medium text-[#202A50] outline-none transition hover:border-[#B18A47]"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filtersOpen && (
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E9E8E4] py-5">
              <span className="mr-2 text-[9px] font-semibold uppercase tracking-[2px] text-[#99958E]">
                Price Range
              </span>

              {PRICE_RANGES.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setPrice(item)}
                  className={`rounded-full px-4 py-2 text-[10px] font-medium transition ${
                    price === item
                      ? "bg-[#202A50] text-white shadow-sm"
                      : "border border-[#E5E1D8] bg-white text-[#77746D] hover:border-[#B18A47] hover:text-[#202A50]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] transition-all ${
                    category === item
                      ? "bg-[#202A50] text-white shadow-[0_6px_16px_rgba(32,42,80,0.18)]"
                      : "border border-[#E8E5DE] bg-white text-[#77746D] hover:border-[#B18A47] hover:text-[#202A50]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[1.6px] text-[#929087]">
              <span>Showing {visibleProducts.length} products</span>
              <span className="hidden h-3 w-px bg-[#DFDBD2] sm:inline-block" />
              <span className="hidden text-[#A58A4E] sm:inline">
                MiniNest · Everyday
              </span>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={isWishlisted(product.id)}
                  isAdded={addedProduct === product.id}
                  onNavigate={navigate}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#E5E1D8] bg-white py-24 text-center">
              <h3 className="font-serif text-3xl text-[#202A50]">
                No products found
              </h3>

              <p className="mt-3 text-xs text-[#929087]">
                Try a different search, price range, or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setPrice("All");
                }}
                className="mt-6 rounded-full bg-[#202A50] px-7 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-white transition hover:bg-[#303D6B]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-10 lg:px-16">
        <div className="border-y border-[#E9E8E4] py-12 text-center sm:py-16">
          <span className="text-[9px] uppercase tracking-[4px] text-[#B18A47]">
            The MiniNest Philosophy
          </span>

          <h2 className="mt-5 font-serif text-3xl leading-tight text-[#202A50] sm:text-5xl">
            Little things. Lasting joy.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-xs leading-6 text-[#99958E]">
            Thoughtfully selected pieces for your desk, your bag and all the
            little moments in between.
          </p>

          <p className="mt-7 text-[10px] font-semibold uppercase tracking-[4px]">
            MININEST <span className="text-[#B18A47]">✳</span>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Shop;
