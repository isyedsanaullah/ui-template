import axios from 'axios';

const PROD_API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';
const SSR_API_URL = process.env.NEXT_LOCALHOST_API_URL || PROD_API_URL;

/**
 * Shared Axios Client for all frontend API requests.
 * Copy into `src/lib/api.js` (or `lib/api.js`) in the target project.
 *
 * Features:
 * - Cookie-based auth (`withCredentials: true`) + optional Bearer fallback
 * - Automatic `X-CSRF-Token` attachment on mutating requests
 * - Single-flight 401 token refresh (`refreshPromise`) so concurrent requests never race
 * - Clean unwrapped helpers (`apiGet`, `apiPost`, `apiPut`, `apiPatch`, `apiDelete`)
 */
const api = axios.create({
  baseURL: typeof window !== 'undefined' ? PROD_API_URL : SSR_API_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

const UNSAFE_HTTP_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const REFRESH_SKIP_PATHS = ['/auth/login', '/auth/refresh', '/auth/logout'];
let refreshPromise = null;

export function getCsrfToken(cookieName = 'ch_csrf') {
  if (typeof document === 'undefined' || !document.cookie) return null;
  for (const rawPair of document.cookie.split(';')) {
    const idx = rawPair.indexOf('=');
    if (idx === -1) continue;
    const name = rawPair.slice(0, idx).trim();
    if (name === cookieName) {
      return decodeURIComponent(rawPair.slice(idx + 1).trim());
    }
  }
  return null;
}

api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('app_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      const method = String(config.method || 'GET').toUpperCase();
      const reqUrl = String(config.url || '');
      const isExemptAuth = REFRESH_SKIP_PATHS.some((p) => reqUrl.includes(p));

      if (UNSAFE_HTTP_METHODS.has(method) && !isExemptAuth && !token) {
        const csrf = getCsrfToken();
        if (csrf) {
          config.headers['X-CSRF-Token'] = csrf;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      const reqUrl = String(originalRequest?.url || '');
      const shouldTryRefresh =
        originalRequest &&
        !originalRequest._retry &&
        !REFRESH_SKIP_PATHS.some((p) => reqUrl.includes(p));

      if (shouldTryRefresh) {
        originalRequest._retry = true;
        try {
          if (!refreshPromise) {
            refreshPromise = api
              .post('/auth/refresh', null, { _skipAuthRedirect: true })
              .finally(() => {
                refreshPromise = null;
              });
          }
          await refreshPromise;
          return api(originalRequest);
        } catch {
          // Fall through to cleanup & redirect
        }
      }

      if (!originalRequest?._skipAuthRedirect) {
        localStorage.removeItem('app_token');
        localStorage.removeItem('app_user');
        if (!window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// Unwrapped JSON response helpers
export const apiGet = (url, config) => api.get(url, config).then((r) => r.data);
export const apiPost = (url, body, config) => api.post(url, body, config).then((r) => r.data);
export const apiPut = (url, body, config) => api.put(url, body, config).then((r) => r.data);
export const apiPatch = (url, body, config) => api.patch(url, body, config).then((r) => r.data);
export const apiDelete = (url, config) => api.delete(url, config).then((r) => r.data);

/**
 * Resolves relative `/api/...` paths to full backend URLs for <img>, PDF, and downloads.
 */
export function resolveFileUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/api/')) {
    const base = PROD_API_URL.replace(/\/api\/?$/, '');
    return `${base}${url}`;
  }
  return url;
}

