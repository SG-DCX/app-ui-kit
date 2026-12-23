import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';

/** Preview-only navigation state: ordinary page visits never start the tour. */
export const weroTourSearch = z.object({ guide: z.literal('wero').optional() });

export function useWeroTour(open: boolean, scrollToWidget = false) {
  const mobileRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    if (!open) return;
    const target = targetRef.current;
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollTimer = window.setTimeout(() => {
      if (scrollToWidget) {
        // Wait for router scroll restoration and layout before locating Wero.
        const top = target.getBoundingClientRect().bottom + window.scrollY - window.innerHeight + 108;
        window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'instant' : 'smooth' });
      }
    }, 150);
    const timer = window.setTimeout(() => setReady(true), scrollToWidget && !reduced ? 1000 : 200);
    return () => { window.clearTimeout(scrollTimer); window.clearTimeout(timer); };
  }, [open, scrollToWidget]);

  return { mobileRef, targetRef, ready: open && ready };
}