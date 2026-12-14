import { Heart, House, LayoutGrid, ShoppingBag, UserRound } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

const ACCOUNT_PATHS = ["/dashboard", "/profile", "/orders", "/order", "/address", "/change-password", "/login"];

/** Mobile-only tab bar with a sliding active pill. */
export function BottomNav() {
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const { user } = useAuth();
  const { pathname } = useLocation();

  const items = [
    { to: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
    { to: "/shop", label: "Shop", icon: LayoutGrid, match: (p: string) => p.startsWith("/shop") || p.startsWith("/product") },
    { to: "/wishlist", label: "Wishlist", icon: Heart, badge: wishCount, match: (p: string) => p === "/wishlist" },
    { to: "/cart", label: "Bag", icon: ShoppingBag, badge: count, match: (p: string) => ["/cart", "/checkout", "/payment"].includes(p) },
    {
      to: user ? "/dashboard" : "/login",
      label: user ? "Account" : "Sign in",
      icon: UserRound,
      match: (p: string) => ACCOUNT_PATHS.some((path) => p.startsWith(path)),
    },
  ];
  const activeIndex = items.findIndex((item) => item.match(pathname));

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="relative mx-auto flex h-16 max-w-md items-stretch overflow-hidden rounded-2xl bg-surface shadow-bar ring-1 ring-line">
        {activeIndex >= 0 ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-1.5 w-[calc((100%-12px)/5)] rounded-xl bg-brand-soft transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        ) : null}
        <ul className="relative z-10 grid w-full grid-cols-5 px-1.5">
          {items.map(({ to, label, icon: Icon, badge }, index) => {
            const active = index === activeIndex;
            return (
              <li key={label}>
                <NavLink
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold transition-colors duration-base",
                    active ? "text-brand-dark" : "text-ink-faint",
                  )}
                >
                  <span className="relative">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 2} />
                    {badge ? (
                      <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] font-black text-white">
                        {badge}
                      </span>
                    ) : null}
                  </span>
                  {label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
