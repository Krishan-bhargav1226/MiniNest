const pick = (kind) => (kind === "local" ? localStorage : sessionStorage);

export function readJson(key, fallback, kind = "local") {
  try {
    const raw = pick(kind).getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key, value, kind = "local") {
  try {
    pick(kind).setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key}.`, error);
  }
}

export function removeKey(key, kind = "local") {
  pick(kind).removeItem(key);
}
