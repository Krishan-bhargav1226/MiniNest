import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { MAIN_NAV } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";
import { SearchBox } from "./SearchBox";

function CountBadge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-black text-white ring-2 ring-surface">
      {count > 99 ? "99+" : count}
    </span>
  );
}

const iconBtn =
  "relative grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-base hover:bg-ink/5";

/** Links are matched on path + query, so "/shop?collection=keychains" is only active on that filter. */
function useIsActive() {
  const location = useLocation();
  return (to: string) => {
    const [path, query] = to.split("?");
    if (location.pathname !== path) return false;
    const current = new URLSearchParams(location.search);
    if (!query) return path !== "/shop" || [...current.keys()].length === 0;
    return [...new URLSearchParams(query)].every(([k, v]) => current.get(k) === v);
  };
}

export function Navbar() {
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const { user } = useAuth();
  const location = useLocation();
  const isActive = useIsActive();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const routeKey = `${location.pathname}${location.search}`;
  const [lastRoute, setLastRoute] = useState(routeKey);

  if (routeKey !== lastRoute) {
    setLastRoute(routeKey);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="container-app flex h-[72px] items-center gap-3 lg:gap-8">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className={cn(iconBtn, "-ml-2 lg:hidden")}
        >
          <Menu className="h-6 w-6" />
        </button>

        <BrandLogo />

        <SearchBox className="hidden max-w-xl flex-1 md:block" />

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
            className={cn(iconBtn, "md:hidden")}
          >
            {searchOpen ? <X className="h-[22px] w-[22px]" /> : <Search className="h-[22px] w-[22px]" />}
          </button>
          <Link
            to={user ? "/dashboard" : "/login"}
            aria-label={user ? "My account" : "Sign in"}
            className={cn(iconBtn, "hidden sm:grid lg:flex lg:w-auto lg:gap-2 lg:px-3")}
          >
            <UserRound className="h-[22px] w-[22px]" />
            <span className="hidden text-sm font-extrabold lg:inline">
              {user ? `Hi, ${user.name.split(" ")[0]}` : "Sign in"}
            </span>
          </Link>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishCount} items`} className={iconBtn}>
            <Heart className="h-[22px] w-[22px]" />
            <CountBadge count={wishCount} />
          </Link>
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${count} items`}
            className={cn(iconBtn, "bg-brand-soft text-brand-dark hover:bg-brand-ring/60")}
          >
            <ShoppingBag className="h-[22px] w-[22px]" />
            <CountBadge count={count} />
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <div className="container-app pb-3 md:hidden">
          <SearchBox autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      ) : null}

      <nav aria-label="Categories" className="hidden border-t border-line lg:block">
        <ul className="container-app flex h-12 items-center gap-1">
          {MAIN_NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-extrabold transition-colors duration-base",
                  isActive(item.to) ? "bg-brand-soft text-brand-dark" : "text-ink-muted hover:bg-ink/5 hover:text-ink",
                )}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="ml-auto">
            <Link to="/orders" className="px-3 text-sm font-bold text-ink-muted hover:text-ink">
              Track order
            </Link>
          </li>
          <li>
            <Link to="/contact" className="px-3 text-sm font-bold text-ink-muted hover:text-ink">
              Help
            </Link>
          </li>
        </ul>
      </nav>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-fade-in flex-col bg-surface shadow-lift">
            <div className="flex items-center justify-between border-b border-line p-4">
              <BrandLogo />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className={iconBtn}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <Link
                to={user ? "/dashboard" : "/login"}
                className="mb-4 flex items-center gap-3 rounded-lg bg-brand-soft p-4"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-surface text-brand">
                  <UserRound className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-extrabold text-ink">{user ? user.name : "Sign in / Register"}</span>
                  <span className="text-sm text-ink-muted">{user ? "View your account" : "Track orders & save favourites"}</span>
                </span>
              </Link>
              <ul className="space-y-1">
                {MAIN_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={cn(
                        "block rounded-md px-4 py-3 font-extrabold",
                        isActive(item.to) ? "bg-page text-brand" : "text-ink hover:bg-page",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="my-4 border-t border-line" />
              <ul className="space-y-1 text-[15px] font-bold text-ink-muted">
                {[
                  { label: "My orders", to: "/orders" },
                  { label: "Wishlist", to: "/wishlist" },
                  { label: "FAQs", to: "/faq" },
                  { label: "Contact us", to: "/contact" },
                  { label: "About MiniNest", to: "/about" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="block rounded-md px-4 py-2.5 hover:bg-page hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
