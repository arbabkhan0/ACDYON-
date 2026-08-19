/**
 * components/ApiStatusBanner.jsx
 *
 * A dev-only banner displayed at the top of the screen showing
 * real-time API connectivity status.
 *
 * Only visible in development (NODE_ENV === 'development').
 * Remove or disable before production.
 */

import useApiHealth from '../hooks/useApiHealth.js';

const ApiStatusBanner = () => {
  const { isLoading, isOnline, healthData, error } = useApiHealth();

  // Hide in production
  if (import.meta.env.PROD) return null;

  if (isLoading) {
    return (
      <div className="bg-yellow-900/60 border-b border-yellow-700 text-yellow-300 text-xs px-4 py-1.5 text-center font-mono">
        Checking API connectivity…
      </div>
    );
  }

  if (isOnline) {
    return (
      <div className="bg-green-900/60 border-b border-green-700 text-green-300 text-xs px-4 py-1.5 text-center font-mono">
        ✓ API online — {healthData?.database === 'connected' ? '✓ MongoDB connected' : `⚠ DB: ${healthData?.database}`}
        {' | '}
        <a
          href="http://localhost:5000/api/health"
          target="_blank"
          rel="noopener noreferrer"
          className="underline opacity-70 hover:opacity-100"
        >
          /api/health
        </a>
      </div>
    );
  }

  return (
    <div className="bg-red-900/60 border-b border-red-700 text-red-300 text-xs px-4 py-1.5 text-center font-mono">
      ✗ API offline — {error} — start the server with{' '}
      <code className="bg-red-950 px-1 rounded">npm run dev</code> in{' '}
      <code className="bg-red-950 px-1 rounded">naviquest/server</code>
    </div>
  );
};

export default ApiStatusBanner;
