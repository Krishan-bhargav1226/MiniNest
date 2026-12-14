import { STORAGE_KEYS } from "@/constants/store";
import type { Address, AddressInput } from "@/types";
import { readJson, writeJson } from "./storage";
import { uid } from "./utils";

const keyFor = (email: string) => `${STORAGE_KEYS.addresses}-${email}`;

export function getAddresses(email: string): Address[] {
  const saved = readJson<Address[]>(keyFor(email), []);
  return Array.isArray(saved) ? saved.map((item) => ({ ...item, id: item.id ?? uid("ad_") })) : [];
}

export function saveAddresses(email: string, addresses: Address[]) {
  writeJson(keyFor(email), addresses);
}

/** Adds or updates an address, keeping exactly one default. */
export function upsertAddress(email: string, input: AddressInput, id?: string) {
  const current = getAddresses(email);
  const isDefault = input.isDefault || current.length === 0;
  const next: Address = { ...input, isDefault, id: id ?? uid("ad_") };
  const merged = id
    ? current.map((item) => (item.id === id ? next : item))
    : [...current, next];
  const normalized = merged.map((item) =>
    isDefault && item.id !== next.id ? { ...item, isDefault: false } : item,
  );
  saveAddresses(email, normalized);
  return normalized;
}

export function deleteAddress(email: string, id: string) {
  const remaining = getAddresses(email).filter((item) => item.id !== id);
  if (remaining.length && !remaining.some((item) => item.isDefault)) {
    remaining[0] = { ...remaining[0], isDefault: true };
  }
  saveAddresses(email, remaining);
  return remaining;
}

export function setDefaultAddress(email: string, id: string) {
  const next = getAddresses(email).map((item) => ({ ...item, isDefault: item.id === id }));
  saveAddresses(email, next);
  return next;
}

export const formatAddress = (a: Pick<AddressInput, "address" | "landmark" | "city" | "state" | "pincode">) =>
  [a.address, a.landmark, a.city, `${a.state} - ${a.pincode}`].filter(Boolean).join(", ");
