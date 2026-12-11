'use client';

import { useEffect, useState } from 'react';

const DEFAULT_MOBILE_QUERY = '(max-width: 767px)';

/**
 * useIsMobile — Reactive SSR-safe phone breakpoint hook (< 768px by default).
 * Switches only shell navigation / Phone views while keeping routes & forms mounted
 * across orientation or viewport changes.
 */
export function useIsMobile(query = DEFAULT_MOBILE_QUERY) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(query);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return isMobile;
}

export default useIsMobile;
