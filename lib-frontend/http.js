import { API_BASE } from './env';

// Preserves the backend's { data, error } envelope. Returns
// { data, error, status }. If the response is not JSON or the network
// throws, synthesizes a { status, message } error object so the UI
// always has a uniform shape to render.
export async function request(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
      signal,
    });
  } catch (networkErr) {
    return {
      data: null,
      error: { status: 0, message: networkErr?.message || 'Network error' },
      status: 0,
    };
  }

  let payload;
  try {
    payload = await res.json();
  } catch {
    return {
      data: null,
      error: { status: res.status, message: `HTTP ${res.status}` },
      status: res.status,
    };
  }

  return {
    data: payload?.data ?? null,
    error: payload?.error ?? null,
    status: res.status,
  };
}
