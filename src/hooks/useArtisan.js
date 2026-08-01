import { useState, useEffect } from 'react';
import { artisanService } from '../services/artisanService';

export const useArtisan = (artisanId) => {
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!artisanId) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    const fetchArtisan = async () => {
      setLoading(true);
      try {
        const data = await artisanService.getArtisanById(artisanId);
        if (isMounted) {
          setArtisan(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch artisan details');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchArtisan();
    return () => {
      isMounted = false;
    };
  }, [artisanId]);

  return { artisan, loading, error };
};
