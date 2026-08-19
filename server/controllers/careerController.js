/**
 * controllers/careerController.js
 * Express request handlers for the /api/careers resource.
 * All DB operations are delegated to careerService.js.
 */

import mongoose from 'mongoose';
import * as careerService from '../services/careerService.js';

// Helper: Ensure DB connection is active before query
const checkDbConnection = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please try again shortly.',
    });
    return false;
  }
  return true;
};

// ─── GET /api/careers ──────────────────────────────────────────────────────
/**
 * @desc  List all career tracks (roadmap excluded for performance)
 * @route GET /api/careers
 * @access Public
 */
export const getCareers = async (req, res, next) => {
  try {
    if (!checkDbConnection(res)) return;

    const careers = await careerService.getAllCareers();

    if (careers.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: [],
        message: 'No career tracks found. Run the seed script to populate data.',
      });
    }

    res.status(200).json({
      success: true,
      count: careers.length,
      data: careers,
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/careers/:slug ────────────────────────────────────────────────
/**
 * @desc  Get a single career track by slug
 * @route GET /api/careers/:slug
 * @access Public
 */
export const getCareerBySlug = async (req, res, next) => {
  try {
    if (!checkDbConnection(res)) return;

    const { slug } = req.params;
    const career = await careerService.getCareerBySlug(slug);

    if (!career) {
      return res.status(404).json({
        success: false,
        message: `Career track not found: "${slug}"`,
      });
    }

    res.status(200).json({
      success: true,
      data: career,
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/careers ─────────────────────────────────────────────────────
/**
 * @desc  Create a new career track (dev/admin protected)
 * @route POST /api/careers
 * @access Protected
 */
export const createCareer = async (req, res, next) => {
  try {
    if (!checkDbConnection(res)) return;

    // Lightweight dev-key guard in non-development environments
    if (process.env.NODE_ENV === 'production') {
      const devKey = req.headers['x-dev-key'];
      if (!devKey || devKey !== process.env.DEV_API_KEY) {
        return res.status(403).json({
          success: false,
          message: 'Access denied: Valid X-Dev-Key required.',
        });
      }
    }

    // Basic payload sanity checks
    const { title, slug, description, skills, nextFocus } = req.body;
    if (!title || !slug || !description || !skills || !nextFocus) {
      return res.status(400).json({
        success: false,
        message: 'Missing required career fields: title, slug, description, skills, nextFocus.',
      });
    }

    const career = await careerService.createCareer(req.body);

    res.status(201).json({
      success: true,
      data: career,
    });
  } catch (error) {
    next(error);
  }
};
