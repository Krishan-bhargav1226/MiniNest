import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { STORAGE_KEYS } from "@/constants/store";
import { getProductById } from "@/data/products";
import { readJson, writeJson } from "@/lib/storage";

const WishlistContext = createContext(undefined);

/** Older builds stored whole product objects; keep only ids. */
function readIds(key) {
  const saved = readJson(key, []);
  if (!Array.isArray(saved)) return [];
  return saved
    .map((item) => (typeof item === "number" ? item : (item)?.id))
    .filter((id) => typeof id === "number" && Boolean(getProductById(id)));
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => readIds(STORAGE_KEYS.wishlist));
  const [recentIds, setRecentIds] = useState(() => readIds(STORAGE_KEYS.recent));

  useEffect(() => writeJson(STORAGE_KEYS.wishlist, ids), [ids]);
  useEffect(() => writeJson(STORAGE_KEYS.recent, recentIds), [recentIds]);

  const isWishlisted = useCallback((id) => ids.includes(id), [ids]);

  const toggleWishlist = useCallback(
    (product) => {
      const adding = !ids.includes(product.id);
      setIds((current) =>
        adding ? [product.id, ...current] : current.filter((id) => id !== product.id),
      );
      return adding;
    },
    [ids],
  );

  const removeFromWishlist = useCallback((id) => {
    setIds((current) => current.filter((item) => item !== id));
  }, []);

  const markViewed = useCallback((id) => {
    setRecentIds((current) => [id, ...current.filter((item) => item !== id)].slice(0, 8));
  }, []);

  const items = useMemo(
    () => ids.map((id) => getProductById(id)).filter((p) => Boolean(p)),
    [ids],
  );

  const value = useMemo(
    () => ({
      ids,
      items,
      count: ids.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      recentIds,
      markViewed,
    }),
    [ids, items, isWishlisted, toggleWishlist, removeFromWishlist, recentIds, markViewed],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
