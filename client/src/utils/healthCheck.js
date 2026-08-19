/**
 * utils/healthCheck.js
 *
 * Utility to call GET /api/health and return structured result.
 * Used by the App component on mount to confirm API connectivity.
 */

import apiClient from '../services/apiClient.js';

/**
 * Checks the API health endpoint.
 * @returns {Promise<{ ok: boolean, data: object|null, error: string|null }>}
 */
export const checkApiHealth = async () => {
  try {
    const { data } = await apiClient.get('/health');
    return { ok: true, data, error: null };
  } catch (err) {
    return {
      ok: false,
      data: null,
      error: err.message || 'API is unreachable',
    };
  }
};
