/**
 * config/db.js
 * Establishes a Mongoose connection to MongoDB.
 * Reads MONGODB_URI from process.env (loaded via dotenv in server.js).
 */

import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn(
      '[DB] MONGODB_URI is not set. Skipping database connection.\n' +
        '     The API will start, but database-dependent routes will fail.\n' +
        '     Set MONGODB_URI in server/.env to enable MongoDB.'
    );
    return;
  }

  try {
    const conn = await mongoose.connect(uri, {
      // These options are the defaults in Mongoose 8+, listed explicitly for clarity.
      serverSelectionTimeoutMS: 5000, // Give up initial connection after 5s
    });

    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[DB] MongoDB connection failed: ${error.message}`);
    // Do NOT call process.exit here so the server can still serve non-DB routes.
    // Production apps may choose to exit — that decision belongs in server.js.
  }
};

export default connectDB;
