/**
 * middleware/validateSlug.js
 * Validates and sanitizes :slug parameter before database queries.
 */

const SLUG_REGEX = /^[a-z0-9-]+$/;
const MAX_SLUG_LENGTH = 60;

export const validateSlug = (req, res, next) => {
  const { slug } = req.params;

  if (!slug || typeof slug !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Career slug parameter is required.',
    });
  }

  const normalized = slug.trim().toLowerCase();

  if (normalized.length > MAX_SLUG_LENGTH || !SLUG_REGEX.test(normalized)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid career slug format. Slugs may only contain lowercase letters, numbers, and hyphens (max 60 characters).',
    });
  }

  req.params.slug = normalized;
  next();
};
