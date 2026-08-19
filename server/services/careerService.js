/**
 * services/careerService.js
 * Business logic layer for Career data operations.
 * Controllers call these functions; models are only touched here.
 */

import Career from '../models/Career.js';

/**
 * Fetch all career tracks (lightweight list — no full roadmap).
 * @returns {Promise<Career[]>}
 */
export const getAllCareers = async () => {
  return Career.find({}, '-roadmap').sort({ title: 1 }).lean();
};

/**
 * Fetch a single career track by slug (full detail including roadmap).
 * @param {string} slug
 * @returns {Promise<Career|null>}
 */
export const getCareerBySlug = async (slug) => {
  return Career.findOne({ slug: slug.toLowerCase() }).lean();
};

/**
 * Create a new career track.
 * Used by the dev-only seed endpoint and the seed script.
 * @param {object} data
 * @returns {Promise<Career>}
 */
export const createCareer = async (data) => {
  const career = new Career(data);
  return career.save();
};

/**
 * Upsert career records by slug (used by seed script to be idempotent).
 * @param {object[]} careers
 * @returns {Promise<object[]>} - array of { upserted, slug }
 */
export const upsertCareers = async (careers) => {
  const results = [];

  for (const career of careers) {
    const result = await Career.findOneAndUpdate(
      { slug: career.slug },
      { $set: career },
      { upsert: true, new: true, runValidators: true }
    );
    results.push({ slug: result.slug, title: result.title });
  }

  return results;
};
