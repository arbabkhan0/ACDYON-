/**
 * hooks/useCareers.js
 * Custom hook — fetches all career tracks with loading, error, and empty states.
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchCareers } from '../services/careerService.js';

const useCareers = () => {
  const [careers, setCareers]     = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]         = useState(null);
  const [isEmpty, setIsEmpty]     = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchCareers();

        if (!cancelled) {
          setCareers(response.data || []);
          setIsEmpty((response.data || []).length === 0);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load career tracks');
          setCareers([]);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [retryCount]);

  return { careers, isLoading, error, isEmpty, retry };
};

export default useCareers;
