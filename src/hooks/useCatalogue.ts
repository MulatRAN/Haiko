import { useEffect, useState } from 'react';
import { fetchCatalogue, type Catalogue } from '@/services/catalogueService';

export function useCatalogue() {
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    void fetchCatalogue().then((data) => {
      if (active) setCatalogue(data);
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [attempt]);

  const retry = () => {
    setError(false);
    setCatalogue(null);
    setAttempt((value) => value + 1);
  };
  return { catalogue, error, retry };
}
