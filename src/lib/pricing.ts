import {
  COUPONS,
  DELIVERY_OPTIONS,
  FREE_SHIPPING_THRESHOLD,
  GIFT_WRAP_FEE,
} from "@/constants/store";
import type { CartLine, Coupon, DeliveryMethod, Product, Totals } from "@/types";

export const lineKey = (productId: number, option?: string) =>
  option ? `${productId}:${option}` : String(productId);

export const toCartLine = (product: Product, quantity = 1, option?: string): CartLine => ({
  key: lineKey(product.id, option),
  productId: product.id,
  name: product.name,
  image: product.image,
  category: product.category,
  price: product.price,
  quantity: Math.max(1, quantity),
  option,
});

export const sumItems = (lines: CartLine[]) =>
  lines.reduce((total, line) => total + line.price * line.quantity, 0);

export const countItems = (lines: CartLine[]) =>
  lines.reduce((total, line) => total + line.quantity, 0);

export type CouponCheck = { ok: true; coupon: Coupon } | { ok: false; error: string };

export function checkCoupon(code: string, subtotal: number): CouponCheck {
  const coupon = COUPONS.find((item) => item.code === code.trim().toUpperCase());
  if (!coupon) return { ok: false, error: "That code doesn't look right. Try MINI10." };
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return { ok: false, error: `Add items worth ₹${coupon.minSubtotal} to use ${coupon.code}.` };
  }
  return { ok: true, coupon };
}

export function couponDiscount(code: string | undefined, subtotal: number) {
  if (!code) return 0;
  const result = checkCoupon(code, subtotal);
  if (!result.ok) return 0;
  const raw = Math.round((subtotal * result.coupon.percent) / 100);
  return result.coupon.maxDiscount ? Math.min(raw, result.coupon.maxDiscount) : raw;
}

export function deliveryFee(method: DeliveryMethod, subtotal: number) {
  if (subtotal === 0) return 0;
  if (method === "standard" && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return DELIVERY_OPTIONS[method].fee;
}

export function computeTotals({
  lines,
  couponCode,
  deliveryMethod = "standard",
  giftWrap = false,
}: {
  lines: CartLine[];
  couponCode?: string;
  deliveryMethod?: DeliveryMethod;
  giftWrap?: boolean;
}): Totals {
  const subtotal = sumItems(lines);
  const discount = couponDiscount(couponCode, subtotal);
  const delivery = deliveryFee(deliveryMethod, subtotal);
  const wrap = giftWrap && subtotal > 0 ? GIFT_WRAP_FEE : 0;
  return {
    itemCount: countItems(lines),
    subtotal,
    discount,
    delivery,
    giftWrap: wrap,
    total: Math.max(0, subtotal - discount + delivery + wrap),
  };
}

/** How much more the shopper needs for free standard shipping. */
export const freeShippingGap = (subtotal: number) =>
  Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
