/**
 * routes/careerRoutes.js
 * Mounts /api/careers endpoints.
 */

import { Router } from 'express';
import {
  getCareers,
  getCareerBySlug,
  createCareer,
} from '../controllers/careerController.js';
import { validateSlug } from '../middleware/validateSlug.js';

const router = Router();

// GET  /api/careers
router.get('/', getCareers);

// POST /api/careers (dev/admin guarded)
router.post('/', createCareer);

// GET  /api/careers/:slug (with slug validation)
router.get('/:slug', validateSlug, getCareerBySlug);

export default router;
