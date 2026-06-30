let cachedData = null;
let cachedAt = 0;

export function getCached(ttlMs) {
  if (!cachedData) return null;
  const age = Date.now() - cachedAt;
  if (age > ttlMs) return null;
  return cachedData;
}

export function setCached(data) {
  cachedData = data;
  cachedAt = Date.now();
}