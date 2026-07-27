// Frontend-only env. The Next.js rewrite in next.config.js proxies
// /api/* to the deployed backend, so defaulting to '' keeps dev and
// production same-origin. Set NEXT_PUBLIC_API_BASE_URL only if you
// need to point at a different backend (e.g. a local API server).
export const API_BASE =
  (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '');
