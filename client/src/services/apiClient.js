/**
 * services/apiClient.js
 *
 * Centralized Axios instance for all NaviQuest API calls.
 *
 * In development, Vite's proxy rewrites /api/* to http://localhost:5000/api/*,
 * so VITE_API_URL is only needed for production builds.
 */

import axios from 'axios';

// Use the env variable when set (e.g. production), otherwise fall back to
// relative /api — which Vite's dev proxy will forward to the Express server.
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,          // 10 second request timeout
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,    // send cookies when the API uses sessions
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    // Attach auth token when available (JWT, etc.)
    // const token = localStorage.getItem('nq_token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalise error shape so callers always receive { message, status }
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    const status = error.response?.status || 0;

    console.error(`[API] ${status} — ${message}`);
    return Promise.reject({ message, status, original: error });
  }
);

export default apiClient;
