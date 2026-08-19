/**
 * controllers/healthController.js
 * Handles GET /api/health with database status checks.
 */

import mongoose from 'mongoose';

/**
 * @desc    Health-check endpoint
 * @route   GET /api/health
 * @access  Public
 */
export const getHealth = async (_req, res) => {
  const dbState = mongoose.connection.readyState;
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  const isConnected = dbState === 1;
  const dbStatus = ['disconnected', 'connected', 'connecting', 'disconnecting'][dbState] ?? 'unknown';

  const status = isConnected ? 200 : 503;

  res.status(status).json({
    success: isConnected,
    message: isConnected ? 'NaviQuest API is healthy' : 'Database connection unavailable',
    environment: process.env.NODE_ENV || 'development',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
};
