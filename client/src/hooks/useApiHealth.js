/**
 * hooks/useApiHealth.js
 *
 * Custom hook that calls the health endpoint on mount and exposes
 * { isLoading, isOnline, healthData, error }.
 *
 * Components can consume this to conditionally show "API offline" banners.
 */

import { useState, useEffect } from 'react';
import { checkApiHealth } from '../utils/healthCheck.js';

const useApiHealth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline]   = useState(false);
  const [healthData, setHealthData] = useState(null);
  const [error, setError]         = useState(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setIsLoading(true);
      const result = await checkApiHealth();

      if (!cancelled) {
        setIsOnline(result.ok);
        setHealthData(result.data);
        setError(result.error);
        setIsLoading(false);
      }
    };

    run();
    return () => { cancelled = true; };
  }, []);

  return { isLoading, isOnline, healthData, error };
};

export default useApiHealth;
