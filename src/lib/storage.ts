type StorageKind = "local" | "session";

const pick = (kind: StorageKind) => (kind === "local" ? localStorage : sessionStorage);

export function readJson<T>(key: string, fallback: T, kind: StorageKind = "local"): T {
  try {
    const raw = pick(kind).getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown, kind: StorageKind = "local") {
  try {
    pick(kind).setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key}.`, error);
  }
}

export function removeKey(key: string, kind: StorageKind = "local") {
  pick(kind).removeItem(key);
}
