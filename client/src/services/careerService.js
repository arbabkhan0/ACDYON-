/**
 * services/careerService.js
 * Frontend Axios service for the /api/careers resource.
 *
 * All calls go through the centralized apiClient, which handles
 * base URL, timeout, and error normalization.
 *
 * NOTE: Data returned by these functions comes from MongoDB via Express.
 * The values are product-demonstration content, not real statistics.
 */

import apiClient from './apiClient.js';

/**
 * Fetch all career tracks.
 * @returns {Promise<{ success: boolean, count: number, data: Career[] }>}
 */
export const fetchCareers = async () => {
  const { data } = await apiClient.get('/careers');
  return data;
};

/**
 * Fetch a single career track by slug.
 * @param {string} slug  e.g. "software-engineering"
 * @returns {Promise<{ success: boolean, data: Career }>}
 */
export const fetchCareerBySlug = async (slug) => {
  const { data } = await apiClient.get(`/careers/${slug}`);
  return data;
};
