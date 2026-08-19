/**
 * pages/NotFoundPage.jsx
 *
 * 404 page shown for unknown client-side routes.
 */

import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-6xl font-display font-bold text-brand-500">404</h1>
      <p className="text-gray-400 text-xl">Page not found</p>
      <Link
        to="/"
        className="px-6 py-3 bg-brand-600 hover:bg-brand-700 rounded-lg font-medium transition-colors"
      >
        Go Home
      </Link>
    </main>
  );
};

export default NotFoundPage;
