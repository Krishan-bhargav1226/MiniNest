export type CollectionId = "keychains" | "accessories" | "stationery";

export type ProductBadge = "Bestseller" | "New" | "Trending" | "Limited";

export type ProductVariant = {
  /** e.g. "Colour", "Pack" */
  label: string;
  options: string[];
};

export type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  collection: CollectionId;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: ProductBadge;
  tags: string[];
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  variant?: ProductVariant;
  stock: number;
};

export type CartLine = {
  /** productId + variant option, so two colours sit on separate lines */
  key: string;
  productId: number;
  name: string;
  image: string;
  category: string;
  price: number;
  quantity: number;
  option?: string;
};

export type User = {
  name: string;
  email: string;
  phone: string;
  avatarColor?: string;
  birthday?: string;
};

export type AddressType = "Home" | "Work" | "Other";

export type Address = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  pincode: string;
  city: string;
  state: string;
  /** House no, street, area */
  address: string;
  landmark?: string;
  type: AddressType;
  isDefault?: boolean;
};

export type AddressInput = Omit<Address, "id">;

export type DeliveryMethod = "standard" | "express";

export type PaymentMethod = "upi" | "card" | "cod";

export type Coupon = {
  code: string;
  label: string;
  percent: number;
  maxDiscount?: number;
  minSubtotal?: number;
};

export type Totals = {
  itemCount: number;
  subtotal: number;
  discount: number;
  delivery: number;
  giftWrap: number;
  total: number;
};

export type CheckoutDraft = {
  mode: "cart" | "buyNow";
  items: CartLine[];
  address: AddressInput;
  deliveryMethod: DeliveryMethod;
  giftWrap: boolean;
  giftMessage: string;
  couponCode?: string;
};

export type PendingPayment = CheckoutDraft & { totals: Totals };

export type OrderStepId = "placed" | "packed" | "shipped" | "out" | "delivered";

export type Order = {
  id: string;
  createdAt: string;
  items: CartLine[];
  totals: Totals;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "Paid" | "Pending";
  address: AddressInput;
  deliveryMethod: DeliveryMethod;
  giftWrap: boolean;
  giftMessage?: string;
  cancelledAt?: string;
};

export type ActionResult = { ok: true } | { ok: false; error: string };

/** Demo forgot-password flow state, kept in sessionStorage. */
export type ResetSession = { email: string; otp: string; sentAt: number; verified: boolean };
