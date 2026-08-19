/**
 * middleware/notFound.js
 * Catch-all handler for unmatched API routes.
 * Registered BEFORE the errorHandler in server.js.
 */

const notFound = (req, res, next) => {
  const error = new Error(`Route not found — ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export default notFound;
