import { config } from '../config.js';
import { getCached, setCached } from '../cache.js';
import { checkAppHealth } from './checkAppHealth.js';

export async function getStatus() {
  const cached = getCached(config.cacheTtlMs);
  if (cached) {
    return cached;
  }

  const results = await Promise.all(
    config.apps.map(async (app) => {
      const result = await checkAppHealth(app);
      return [app.key, result];
    })
  );

  const status = Object.fromEntries(results);
  status.checkedAt = new Date().toISOString();

  setCached(status);
  return status;
}