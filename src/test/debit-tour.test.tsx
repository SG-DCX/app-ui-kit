import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';
import { debitTourSearch, useWeroTour, weroTourSearch } from '@/components/screens/use-wero-tour';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('Visite Prélèvements', () => {
  it('ne lance pas la visite lors d’une ouverture ordinaire du compte', () => {
    expect(debitTourSearch.parse({})).toEqual({});
    const { result } = renderHook(() => useWeroTour(false));
    expect(result.current.ready).toBe(false);
  });
  it('accepte le guide Prélèvements uniquement sur le compte et conserve Wero séparé', () => {
    expect(debitTourSearch.parse({ guide: 'prelevements' })).toEqual({ guide: 'prelevements' });
    expect(debitTourSearch.safeParse({ guide: 'wero' }).success).toBe(false);
    expect(weroTourSearch.safeParse({ guide: 'prelevements' }).success).toBe(false);
  });
  it('termine une fermeture unique après la sortie de 150 ms, même sur double appui', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const done = vi.fn();
    const { result } = renderHook(() => useWeroTour(false));
    act(() => { result.current.close(done); result.current.close(done); });
    expect(result.current.phase).toBe('exiting');
    act(() => vi.advanceTimersByTime(149));
    expect(done).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(done).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('idle');
  });
});