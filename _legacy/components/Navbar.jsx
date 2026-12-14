import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const mobileItems = [
  { label: "Home", icon: "⌂", path: "/" },
  { label: "Shop", icon: "▦", path: "/shop" },
  { label: "Wishlist", icon: "♡", path: "/wishlist" },
  { label: "Cart", icon: "🛒", path: "/cart" },
  { label: "Profile", icon: "♙", path: "/profile" },
];

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const goTo = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const isActive = (path) => {
    const [pathname, query] = path.split("?");
    if (location.pathname !== pathname) return false;
    if (!query) {
      return pathname !== "/shop" || !new URLSearchParams(location.search).has("category");
    }

    const [key, value] = query.split("=");
    return new URLSearchParams(location.search).get(key) === value;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-[#E9EBF1] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goTo("/")}
            className="flex items-center gap-2 text-left shrink-0"
            aria-label="MiniNest home"
          >
            <span className="text-3xl">🍂</span>
            <span>
              <span className="block text-xl sm:text-2xl font-bold text-[#202A50]">
                MiniNest
              </span>
              <span className="block text-[9px] tracking-[3px] text-[#B18A47] font-semibold">
                LITTLE JOYS STORE
              </span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#515A76]" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => goTo(item.path)}
                className={`hover:text-[#B18A47] transition ${isActive(item.path) ? "text-[#B18A47] font-bold" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4 text-xl text-[#202A50]">
            <form onSubmit={handleSearch} className="flex items-center">
              {searchOpen && (
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  autoFocus
                  className="w-28 sm:w-40 border border-[#E9EBF1] rounded-l-lg px-3 py-1.5 text-sm outline-none focus:border-[#B18A47]"
                />
              )}
              <button
                type={searchOpen ? "submit" : "button"}
                onClick={() => !searchOpen && setSearchOpen(true)}
                aria-label="Search products"
                className={`hover:text-[#B18A47] transition ${searchOpen ? "border border-l-0 border-[#E9EBF1] rounded-r-lg px-2 py-1.5 text-base" : ""}`}
              >
                ⌕
              </button>
            </form>
            <button type="button" onClick={() => goTo("/wishlist")} aria-label={`Wishlist, ${wishlistCount} items`} className="relative hover:text-[#B18A47] transition">
              ♡
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B18A47] text-white rounded-full min-w-4 h-4 px-1 text-[9px] flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button type="button" onClick={() => goTo("/cart")} aria-label={`Cart, ${cartCount} items`} className="relative hover:text-[#B18A47] transition">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B18A47] text-white rounded-full min-w-4 h-4 px-1 text-[9px] flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button type="button" onClick={() => goTo("/profile")} aria-label="Profile" className="hidden sm:inline hover:text-[#B18A47] transition">
              ♙
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden text-base border border-[#E9EBF1] rounded-lg px-2 py-1"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lg:hidden border-t border-[#E9EBF1] bg-white px-4 py-3 flex flex-col gap-1" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => goTo(item.path)}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-[#F7F4EC] ${isActive(item.path) ? "text-[#B18A47]" : "text-[#515A76]"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E9EBF1] shadow-lg" aria-label="Quick navigation">
        <div className="grid grid-cols-5 py-2">
          {mobileItems.map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => goTo(item.path)}
              className={`flex flex-col items-center gap-1 text-[10px] ${isActive(item.path) ? "text-[#B18A47]" : "text-[#707891]"}`}
            >
              <span className="text-lg relative">
                {item.icon}
                {item.label === "Wishlist" && wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-[#B18A47] text-white rounded-full min-w-4 h-4 px-1 text-[9px] flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
                {item.label === "Cart" && cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-[#B18A47] text-white rounded-full min-w-4 h-4 px-1 text-[9px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
