const ORDERS_STORAGE_KEY = "mininest-orders";
const LAST_ORDER_STORAGE_KEY = "mininest-last-order";

function readStorage(key) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(`Unable to read ${key}.`, error);
    return [];
  }
}

export function getStoredOrders() {
  return readStorage(ORDERS_STORAGE_KEY);
}

export function getAllOrders() {
  return getStoredOrders();
}

export function findOrderById(id) {
  if (!id) return null;
  return getAllOrders().find((order) => order.id === id);
}

export function saveOrder(order) {
  const current = getStoredOrders();
  const next = [order, ...current.filter((item) => item.id !== order.id)];
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
    localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch (error) {
    console.error("Unable to save order.", error);
  }
  return order;
}

export function getLastOrder() {
  try {
    const saved = localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error("Unable to read the latest order.", error);
    return null;
  }
}

export function createOrder(orderInfo) {
  const date = new Date();
  const random = globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 8)
    : Math.random().toString(36).slice(2, 10);
  const id = `MN${date.getTime().toString().slice(-8)}${random.toUpperCase()}`;
  const method = orderInfo.paymentMethod;
  const payment = method === "cod" ? "Pending" : "Paid";

  return {
    id,
    createdAt: date.toISOString(),
    date: date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    status: "Processing",
    total: orderInfo.total,
    subtotal: orderInfo.subtotal,
    discount: orderInfo.discount,
    deliveryCharge: orderInfo.deliveryCharge,
    payment,
    paymentMethod:
      method === "cod"
        ? "Cash on Delivery"
        : method === "upi"
          ? "UPI Payment"
          : "Credit / Debit Card",
    customer: orderInfo.address.name,
    phone: orderInfo.address.phone,
    address: `${orderInfo.address.fullAddress}, ${orderInfo.address.city}, ${orderInfo.address.state} - ${orderInfo.address.pincode}`,
    estimatedDelivery: orderInfo.deliveryMethod === "express"
      ? "2–3 business days"
      : "5–7 business days",
    statusHistory: [
      {
        status: "Processing",
        date: date.toISOString(),
      },
    ],
    products: orderInfo.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.emoji || item.image,
    })),
  };
}
