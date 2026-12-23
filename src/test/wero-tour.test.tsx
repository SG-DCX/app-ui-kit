import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { TooltipsSpotlight } from '@/components/ui/TooltipsSpotlight';
import { weroTourSearch } from '@/components/screens/use-wero-tour';

afterEach(cleanup);

function Demo({ dismiss = false, onClose = () => {}, onTarget = () => {} }: { dismiss?: boolean; onClose?: () => void; onTarget?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  return <><button ref={ref} onClick={onTarget}>Paiement mobile</button><TooltipsSpotlight open targetRef={ref} dismissOnBackdrop={dismiss} title="Wero" step={1} totalSteps={2} onClose={onClose} /></>;
}

describe('Visite Wero', () => {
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