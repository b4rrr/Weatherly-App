import { useEffect, useState } from 'react';

/**
 * Returns the current Date and refreshes it on an interval, so clocks,
 * the sun position and "next 24 hours" data stay up to date while the
 * page is left open.
 *
 * @param {number} intervalMs – how often to tick (default 30 s)
 */
export default function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
