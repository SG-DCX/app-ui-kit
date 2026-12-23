import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useRef } from 'react';
import { TooltipsSpotlight } from '@/components/ui/TooltipsSpotlight';
import { useWeroTour, WERO_MOTION, weroTourSearch } from '@/components/screens/use-wero-tour';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

function Demo({ dismiss = false, onClose = () => {}, onTarget = () => {} }: { dismiss?: boolean; onClose?: () => void; onTarget?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  return <><button ref={ref} onClick={onTarget}>Paiement mobile</button><TooltipsSpotlight open targetRef={ref} dismissOnBackdrop={dismiss} title="Wero" step={1} totalSteps={2} onClose={onClose} /></>;
}

describe('Visite Wero', () => {
  it('retire le voile avant le repère de navigation et ignore les doubles appuis', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const done = vi.fn();
    const { result } = renderHook(() => useWeroTour(false));
    act(() => { result.current.depart('virements', done); result.current.depart('virements', done); });
    expect(result.current.phase).toBe('exiting');
    act(() => vi.advanceTimersByTime(150));
    expect(result.current.phase).toBe('pointing');
    expect(done).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(200));
    expect(done).toHaveBeenCalledOnce();
  });
  it('annule la navigation différée quand la page est quittée', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const done = vi.fn();
    const { result, unmount } = renderHook(() => useWeroTour(false));
    act(() => result.current.depart('accueil', done));
    unmount();
    act(() => vi.runAllTimers());
    expect(done).not.toHaveBeenCalled();
  });
  it('ferme en 150 ms sans changer immédiatement de page', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const done = vi.fn();
    const { result } = renderHook(() => useWeroTour(false));
    act(() => result.current.close(done));
    expect(result.current.phase).toBe('exiting');
    expect(done).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(150));
    expect(done).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('idle');
  });
  it('ne fait pas attendre les animations en mode mouvement réduit', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const done = vi.fn();
    const { result } = renderHook(() => useWeroTour(false));
    act(() => result.current.depart('accueil', done));
    act(() => vi.runAllTimers());
    expect(done).toHaveBeenCalledOnce();
    expect(WERO_MOTION.scroll).toBe(600);
  });
  it('ne lance pas la visite lors d’une navigation ordinaire', () => {
    expect(weroTourSearch.parse({})).toEqual({});
  });
  it('accepte uniquement le guide Wero demandé', () => {
    expect(weroTourSearch.parse({ guide: 'wero' })).toEqual({ guide: 'wero' });
    expect(weroTourSearch.safeParse({ guide: 'autre' }).success).toBe(false);
  });
  it('ferme sur le voile sans déclencher la cible sous-jacente', async () => {
    const onClose = vi.fn();
    const onTarget = vi.fn();
    render(<Demo dismiss onClose={onClose} onTarget={onTarget} />);
    await screen.findByRole('dialog');
    const backdrop = document.querySelector('[data-part="tooltip-overlay-backdrop"]');
    if (!backdrop) throw new Error('Voile absent');
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledOnce();
    expect(onTarget).not.toHaveBeenCalled();
  });
  it('préserve le comportement bloquant des autres visites', async () => {
    const onClose = vi.fn();
    render(<Demo onClose={onClose} />);
    await screen.findByRole('dialog');
    const backdrop = document.querySelector('[data-part="tooltip-overlay-backdrop"]');
    if (!backdrop) throw new Error('Voile absent');
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();
  });
});