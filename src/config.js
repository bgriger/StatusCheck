import 'dotenv/config';

const required = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
};

export const config = {
  port: process.env.PORT || 3000,
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  cacheTtlMs: Number(process.env.CACHE_TTL_SECONDS || 15) * 1000,
  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS || 3000),
  apps: [
    { key: 'tracker', url: required('TRACKER_HEALTH_URL') },
    { key: 'azn', url: required('AZN_HEALTH_URL') },
    { key: 'kanban', url: required('KANBAN_HEALTH_URL') },
  ],
};