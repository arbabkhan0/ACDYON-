/**
 * hooks/useCareer.js
 * Custom hook — fetches a single career track by slug.
 */

import { useState, useEffect } from 'react';
import { fetchCareerBySlug } from '../services/careerService.js';

const useCareer = (slug) => {
  const [career, setCareer]     = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    if (!slug) {
      setIsLoading(false);
      setError('No slug provided');
      return;
    }

    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchCareerBySlug(slug);

        if (!cancelled) {
          setCareer(response.data || null);
        }
      } catch (err) {
        if (!cancelled) {
          // 404 → user-friendly "not found" message
          const message =
            err.status === 404
              ? `No career track found for "${slug}"`
              : err.message || 'Failed to load career';
          setError(message);
          setCareer(null);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [slug]);

  return { career, isLoading, error };
};

export default useCareer;
