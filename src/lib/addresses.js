import { STORAGE_KEYS } from "@/constants/store";

import { readJson, writeJson } from "./storage";
import { uid } from "./utils";

const keyFor = (email) => `${STORAGE_KEYS.addresses}-${email}`;

export function getAddresses(email) {
  const saved = readJson(keyFor(email), []);
  return Array.isArray(saved) ? saved.map((item) => ({ ...item, id: item.id ?? uid("ad_") })) : [];
}

export function saveAddresses(email, addresses) {
  writeJson(keyFor(email), addresses);
}

/** Adds or updates an address, keeping exactly one default. */
export function upsertAddress(email, input, id) {
  const current = getAddresses(email);
  const isDefault = input.isDefault || current.length === 0;
  const next = { ...input, isDefault, id: id ?? uid("ad_") };
  const merged = id
    ? current.map((item) => (item.id === id ? next : item))
    : [...current, next];
  const normalized = merged.map((item) =>
    isDefault && item.id !== next.id ? { ...item, isDefault: false } : item,
  );
  saveAddresses(email, normalized);
  return normalized;
}

export function deleteAddress(email, id) {
  const remaining = getAddresses(email).filter((item) => item.id !== id);
  if (remaining.length && !remaining.some((item) => item.isDefault)) {
    remaining[0] = { ...remaining[0], isDefault: true };
  }
  saveAddresses(email, remaining);
  return remaining;
}

export function setDefaultAddress(email, id) {
  const next = getAddresses(email).map((item) => ({ ...item, isDefault: item.id === id }));
  saveAddresses(email, next);
  return next;
}

export const formatAddress = (a) =>
  [a.address, a.landmark, a.city, `${a.state} - ${a.pincode}`].filter(Boolean).join(", ");
