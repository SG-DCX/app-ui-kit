import { useCallback, useEffect, useRef, useState } from 'react';
import { z } from 'zod';

/** Preview-only navigation state: ordinary page visits never start the tour. */
export const weroTourSearch = z.object({ guide: z.literal('wero').optional() });
export const debitTourSearch = z.object({ guide: z.literal('prelevements').optional() });
export const contactTourSearch = z.object({ guide: z.literal('contact').optional() });
export const WERO_MOTION = { scroll: 600, exit: 150, point: 200, settle: 80 } as const;
export type WeroPhase = 'idle' | 'moving' | 'ready' | 'exiting' | 'pointing';

export function useWeroTour(open: boolean, scrollToWidget = false) {
  const mobileRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<WeroPhase>('idle');
  const [pointedTab, setPointedTab] = useState<'accueil' | 'virements' | 'contact' | ''>('');
  const busy = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const later = useCallback((action: () => void, delay: number) => {
    timers.current.push(setTimeout(action, delay));
  }, []);
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  useEffect(() => {
    busy.current = false;
    setPhase(open ? 'moving' : 'idle');
    if (!open) return;
    let frame = 0;
    const timer = window.setTimeout(() => {
      const target = targetRef.current;
      if (!target) return;
      const start = window.scrollY;
      const destination = scrollToWidget ? Math.max(0, target.getBoundingClientRect().bottom + start - window.innerHeight + 108) : start;
      const duration = reduced() ? 0 : scrollToWidget ? WERO_MOTION.scroll : 180;
      const started = performance.now();
      const tick = (now: number) => {
        const progress = duration ? Math.min(1, (now - started) / duration) : 1;
        const eased = 1 - Math.pow(1 - progress, 3);
        if (scrollToWidget) window.scrollTo({ top: start + (destination - start) * eased, behavior: 'instant' });
        if (progress < 1) frame = requestAnimationFrame(tick);
        else later(() => { if (!busy.current) setPhase('ready'); }, reduced() ? 0 : WERO_MOTION.settle);
      };
      frame = requestAnimationFrame(tick);
    }, 100);
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); timers.current.forEach(clearTimeout); timers.current = []; };
  }, [open, scrollToWidget, later]);

  useEffect(() => {
    const node = mobileRef.current;
    if (!node) return;
    node.dataset['weroPhase'] = phase;
    node.dataset['weroTab'] = pointedTab;
    return () => { delete node.dataset['weroPhase']; delete node.dataset['weroTab']; };
  }, [phase, pointedTab]);

  const close = useCallback((done: () => void) => {
    if (busy.current) return;
    busy.current = true;
    setPhase('exiting');
    later(() => { setPhase('idle'); done(); }, reduced() ? 0 : WERO_MOTION.exit);
  }, [later]);

  const depart = useCallback((tab: 'accueil' | 'virements' | 'contact', done: () => void) => {
    if (busy.current) return;
    busy.current = true;
    setPhase('exiting');
    later(() => {
      setPhase('pointing');
      setPointedTab(tab);
      later(done, reduced() ? 0 : WERO_MOTION.point);
    }, reduced() ? 0 : WERO_MOTION.exit);
  }, [later]);

  return { mobileRef, targetRef, phase, close, depart, ready: open && (phase === 'ready' || phase === 'exiting'), spotlightClass: `wero-spotlight ${phase === 'exiting' ? 'wero-spotlight-exit' : ''}` };
}
