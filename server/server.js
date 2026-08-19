/**
 * server.js
 * Entry point for the NaviQuest Express server.
 *
 * Production Features:
 *  1. Security headers via Helmet
 *  2. Rate limiting for API abuse prevention
 *  3. Strict CORS configuration based on CLIENT_URL
 *  4. Request body size limits (10kb)
 *  5. Centralized 404 & production-sanitized error handling
 *  6. Graceful shutdown handler
 */

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import connectDB from './config/db.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import healthRoutes from './routes/healthRoutes.js';
import careerRoutes from './routes/careerRoutes.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

// ─── Connect to MongoDB ───────────────────────────────────────────────────────
connectDB();

// ─── App Setup ────────────────────────────────────────────────────────────────
const app = express();

// ─── Security & Core Middleware ───────────────────────────────────────────────
// Security HTTP headers
app.use(helmet());

// Strict CORS configuration
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, server-to-server) in dev
      if (!origin && process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Blocked by CORS policy: Origin not allowed.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Dev-Key'],
  })
);

// Payload size limits to mitigate large body DoS attacks
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// HTTP request logger
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// Apply rate limiting to all API routes
app.use('/api/', apiLimiter);

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/health', healthRoutes);
app.use('/api/careers', careerRoutes);

// Root endpoint — public API description
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'NaviQuest API. Use /api/* for resource endpoints.',
    endpoints: [
      'GET  /api/health',
      'GET  /api/careers',
      'GET  /api/careers/:slug',
      'POST /api/careers',
    ],
  });
});

// ─── 404 & Error Handlers ─────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`\n🚀 NaviQuest API running`);
  console.log(`   ➜ http://localhost:${PORT}`);
  console.log(`   ➜ Health:   http://localhost:${PORT}/api/health`);
  console.log(`   ➜ Careers:  http://localhost:${PORT}/api/careers`);
  console.log(`   ➜ Allowed CORS: ${allowedOrigins.join(', ')}`);
  console.log(`   ➜ Environment:  ${process.env.NODE_ENV || 'development'}\n`);
});

// Graceful shutdown
const handleShutdown = () => {
  console.log('\n[Server] Shutting down gracefully...');
  server.close(() => {
    console.log('[Server] HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGTERM', handleShutdown);
process.on('SIGINT', handleShutdown);

export default app;
