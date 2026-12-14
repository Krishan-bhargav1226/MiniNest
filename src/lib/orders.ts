import { DELIVERY_OPTIONS, STORAGE_KEYS } from "@/constants/store";
import type { Order, OrderStepId, PaymentMethod, PendingPayment } from "@/types";
import { readJson, writeJson } from "./storage";
import { uid } from "./utils";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

export const ORDER_STEPS: { id: OrderStepId; label: string; detail: string }[] = [
  { id: "placed", label: "Order placed", detail: "We've received your order." },
  { id: "packed", label: "Packed with love", detail: "Your goodies are wrapped and boxed." },
  { id: "shipped", label: "Shipped", detail: "Handed over to our delivery partner." },
  { id: "out", label: "Out for delivery", detail: "Arriving at your doorstep today." },
  { id: "delivered", label: "Delivered", detail: "Enjoy your little joys!" },
];

export function getOrders(): Order[] {
  const orders = readJson<Order[]>(STORAGE_KEYS.orders, []);
  return Array.isArray(orders) ? orders : [];
}

export function findOrder(id: string | undefined) {
  if (!id) return undefined;
  return getOrders().find((order) => order.id === id);
}

function persist(orders: Order[]) {
  writeJson(STORAGE_KEYS.orders, orders);
}

export function createOrder(pending: PendingPayment, paymentMethod: PaymentMethod): Order {
  const now = new Date();
  const order: Order = {
    id: `MN${now.getTime().toString().slice(-6)}${uid().slice(0, 4).toUpperCase()}`,
    createdAt: now.toISOString(),
    items: pending.items,
    totals: pending.totals,
    couponCode: pending.couponCode,
    paymentMethod,
    paymentStatus: paymentMethod === "cod" ? "Pending" : "Paid",
    address: pending.address,
    deliveryMethod: pending.deliveryMethod,
    giftWrap: pending.giftWrap,
    giftMessage: pending.giftMessage.trim() || undefined,
  };
  persist([order, ...getOrders()]);
  return order;
}

/** Demo timeline: each step unlocks after a fixed share of the delivery window. */
function stepTimes(order: Order) {
  const start = new Date(order.createdAt).getTime();
  const days = DELIVERY_OPTIONS[order.deliveryMethod].days;
  return [start, start + 2 * HOUR, start + DAY, start + (days - 1) * DAY, start + days * DAY];
}

export function orderProgress(order: Order, now = Date.now()) {
  const times = stepTimes(order);
  const stepIndex = order.cancelledAt
    ? 0
    : times.reduce((index, time, i) => (now >= time ? i : index), 0);
  const steps = ORDER_STEPS.map((step, i) => ({
    ...step,
    at: new Date(times[i]).toISOString(),
    done: !order.cancelledAt && i <= stepIndex,
  }));
  return {
    stepIndex,
    steps,
    current: ORDER_STEPS[stepIndex],
    cancelled: Boolean(order.cancelledAt),
    delivered: !order.cancelledAt && stepIndex === ORDER_STEPS.length - 1,
    expectedBy: new Date(times[times.length - 1]).toISOString(),
  };
}

export function orderStatusLabel(order: Order) {
  if (order.cancelledAt) return "Cancelled";
  return orderProgress(order).current.label;
}

/** Orders can be cancelled until they ship. */
export const canCancel = (order: Order) =>
  !order.cancelledAt && orderProgress(order).stepIndex < 2;

export function cancelOrder(id: string) {
  const orders = getOrders().map((order) =>
    order.id === id && canCancel(order) ? { ...order, cancelledAt: new Date().toISOString() } : order,
  );
  persist(orders);
  return orders.find((order) => order.id === id);
}

export const formatDate = (iso: string, withTime = false) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
