import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/constants/store";
import { checkCoupon, computeTotals, lineKey, toCartLine } from "@/lib/pricing";
import { readJson, removeKey, writeJson } from "@/lib/storage";
import type { CartLine, Product, Totals } from "@/types";

type CartContextType = {
  lines: CartLine[];
  count: number;
  totals: Totals;
  couponCode?: string;
  addToCart: (product: Product, quantity?: number, option?: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  removeLines: (keys: string[]) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: true } | { ok: false; error: string };
  removeCoupon: () => void;
  quantityOf: (productId: number) => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function readCart(): CartLine[] {
  const saved = readJson<CartLine[]>(STORAGE_KEYS.cart, []);
  return Array.isArray(saved) ? saved.filter((line) => line?.key && line.quantity > 0) : [];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart);
  const [couponCode, setCouponCode] = useState<string | undefined>(
    () => readJson<string | null>(STORAGE_KEYS.coupon, null) ?? undefined,
  );

  useEffect(() => writeJson(STORAGE_KEYS.cart, lines), [lines]);
  useEffect(() => {
    if (couponCode) writeJson(STORAGE_KEYS.coupon, couponCode);
    else removeKey(STORAGE_KEYS.coupon);
  }, [couponCode]);

  const addToCart = useCallback<CartContextType["addToCart"]>((product, quantity = 1, option) => {
    const key = lineKey(product.id, option);
    const qty = Math.max(1, Math.floor(quantity) || 1);
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (!existing) return [...current, toCartLine(product, qty, option)];
      return current.map((line) =>
        line.key === key
          ? { ...line, quantity: Math.min(product.stock, line.quantity + qty) }
          : line,
      );
    });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const qty = Math.max(1, Math.floor(quantity) || 1);
    setLines((current) => current.map((line) => (line.key === key ? { ...line, quantity: qty } : line)));
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const removeLines = useCallback((keys: string[]) => {
    setLines((current) => current.filter((line) => !keys.includes(line.key)));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
    setCouponCode(undefined);
  }, []);

  const totals = useMemo(() => computeTotals({ lines, couponCode }), [lines, couponCode]);

  const applyCoupon = useCallback<CartContextType["applyCoupon"]>(
    (code) => {
      const result = checkCoupon(code, totals.subtotal);
      if (!result.ok) return result;
      setCouponCode(result.coupon.code);
      return { ok: true };
    },
    [totals.subtotal],
  );

  const removeCoupon = useCallback(() => setCouponCode(undefined), []);

  const quantityOf = useCallback(
    (productId: number) =>
      lines.filter((line) => line.productId === productId).reduce((n, line) => n + line.quantity, 0),
    [lines],
  );

  /** Drop a coupon that no longer qualifies (e.g. items removed below its minimum). */
  const activeCoupon =
    couponCode && checkCoupon(couponCode, totals.subtotal).ok ? couponCode : undefined;

  const value = useMemo(
    () => ({
      lines,
      count: totals.itemCount,
      totals,
      couponCode: activeCoupon,
      addToCart,
      updateQuantity,
      removeLine,
      removeLines,
      clearCart,
      applyCoupon,
      removeCoupon,
      quantityOf,
    }),
    [lines, totals, activeCoupon, addToCart, updateQuantity, removeLine, removeLines, clearCart, applyCoupon, removeCoupon, quantityOf],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
