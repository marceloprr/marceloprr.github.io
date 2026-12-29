import { useEffect, useState } from 'react';
import { NAVIGATE_EVENT, readLocation, type AppLocation } from '../lib/router';

export function useLocation(): AppLocation {
  const [location, setLocation] = useState<AppLocation>(readLocation);

  useEffect(() => {
    const update = () => setLocation(readLocation());
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    window.addEventListener(NAVIGATE_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
      window.removeEventListener(NAVIGATE_EVENT, update);
    };
  }, []);

  return location;
}
