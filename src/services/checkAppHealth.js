import { config } from '../config.js';

export async function checkAppHealth(app) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.requestTimeoutMs);

  try {
    const res = await fetch(app.url, { signal: controller.signal });

    if (!res.ok) {
      return { status: 'Down' };
    }

    const body = await res.json();
    return {
      status: body.status ?? 'Unknown',
      checks: body.checks ?? [],
    };
  } catch (err) {
    return { status: 'Down' };
  } finally {
    clearTimeout(timeout);
  }
}