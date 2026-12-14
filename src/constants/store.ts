import type { CollectionId, Coupon, DeliveryMethod, PaymentMethod } from "@/types";

export const APP_NAME = "MiniNest";
export const APP_TAGLINE = "Little Joys Store";
export const SUPPORT_EMAIL = "hello@mininest.in";
export const SUPPORT_PHONE = "+91 98765 43210";
export const INSTAGRAM_HANDLE = "@mininest.store";

export const STORAGE_KEYS = {
  user: "mininest-user",
  session: "mininest-session",
  demoUsers: "mininest-demo-users",
  cart: "mininest-cart-v2",
  coupon: "mininest-coupon",
  wishlist: "mininest-wishlist",
  recent: "mininest-recently-viewed",
  orders: "mininest-orders-v2",
  addresses: "mininest-addresses",
  checkout: "mininest-checkout",
  payment: "mininest-payment",
  lastOrder: "mininest-order-success",
  passwordReset: "mininest-password-reset",
} as const;

export const FREE_SHIPPING_THRESHOLD = 499;
export const GIFT_WRAP_FEE = 29;

export const DELIVERY_OPTIONS: Record<
  DeliveryMethod,
  { label: string; eta: string; days: number; fee: number }
> = {
  standard: { label: "Standard Delivery", eta: "5–7 business days", days: 6, fee: 49 },
  express: { label: "Express Delivery", eta: "2–3 business days", days: 3, fee: 99 },
};

export const PAYMENT_OPTIONS: Record<PaymentMethod, { label: string; detail: string }> = {
  upi: { label: "UPI", detail: "Google Pay, PhonePe, Paytm" },
  card: { label: "Credit / Debit Card", detail: "Visa, Mastercard, RuPay" },
  cod: { label: "Cash on Delivery", detail: "Pay when your parcel arrives" },
};

export const COUPONS: Coupon[] = [
  { code: "MINI10", label: "10% off on everything", percent: 10 },
  {
    code: "FIRST20",
    label: "20% off your first order (up to ₹150)",
    percent: 20,
    maxDiscount: 150,
    minSubtotal: 399,
  },
];

export type CollectionMeta = {
  id: CollectionId;
  name: string;
  blurb: string;
  image: string;
  /** Tailwind classes for the pastel block behind the collection */
  tone: string;
};

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: "keychains",
    name: "Keychains",
    blurb: "Plushies & crochet buddies for keys and bags",
    image:
      "https://images.pexels.com/photos/368736/pexels-photo-368736.jpeg?auto=compress&cs=tinysrgb&w=800",
    tone: "bg-peach-soft text-peach",
  },
  {
    id: "accessories",
    name: "Accessories",
    blurb: "Clips, scrunchies, pins and pouches",
    image:
      "https://images.pexels.com/photos/6044135/pexels-photo-6044135.jpeg?auto=compress&cs=tinysrgb&w=800",
    tone: "bg-lilac-soft text-lilac",
  },
  {
    id: "stationery",
    name: "Stationery",
    blurb: "Pens, notebooks, washi & desk goodies",
    image:
      "https://images.pexels.com/photos/6193083/pexels-photo-6193083.jpeg?auto=compress&cs=tinysrgb&w=800",
    tone: "bg-sky-soft text-sky",
  },
];

export const PRICE_RANGES = [
  { id: "all", label: "Any price", min: 0, max: Infinity },
  { id: "under-100", label: "Under ₹100", min: 0, max: 99 },
  { id: "100-200", label: "₹100 – ₹200", min: 100, max: 200 },
  { id: "above-200", label: "Above ₹200", min: 201, max: Infinity },
] as const;

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]["id"];
export type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];

export const MAIN_NAV = [
  { label: "Home", to: "/" },
  { label: "Shop All", to: "/shop" },
  { label: "Keychains", to: "/shop?collection=keychains" },
  { label: "Accessories", to: "/shop?collection=accessories" },
  { label: "Stationery", to: "/shop?collection=stationery" },
  { label: "Gift Under ₹199", to: "/shop?max=199" },
] as const;

export const FOOTER_LINKS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/shop" },
      { label: "Keychains", to: "/shop?collection=keychains" },
      { label: "Accessories", to: "/shop?collection=accessories" },
      { label: "Stationery", to: "/shop?collection=stationery" },
      { label: "Wishlist", to: "/wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track Order", to: "/orders" },
      { label: "FAQs", to: "/faq" },
      { label: "Shipping Policy", to: "/shipping-policy" },
      { label: "Returns & Exchanges", to: "/return-policy" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "MiniNest",
    links: [
      { label: "About Us", to: "/about" },
      { label: "My Account", to: "/dashboard" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
] as const;
