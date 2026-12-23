import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMemo, useRef } from 'react';
import { contactTourSearch, debitTourSearch, weroTourSearch } from '@/components/screens/use-wero-tour';
import { TooltipsSpotlight } from '@/components/ui/TooltipsSpotlight';

afterEach(cleanup);

function TwoTargets({ onClose = () => {}, spotlightMode = 'separate' }: { onClose?: () => void; spotlightMode?: 'separate' | 'grouped' }) {
  const first = useRef<HTMLButtonElement>(null);
  const second = useRef<HTMLButtonElement>(null);
  const extra = useMemo(() => [second], []);
  return <><button ref={first}>Contestation</button><button ref={second}>Résiliation</button><button>Messagerie</button><TooltipsSpotlight open targetRef={first} additionalTargetRefs={extra} spotlightMode={spotlightMode} title="Vos rubriques" ctaLabel="Fermer" dismissOnBackdrop onClose={onClose} onNext={onClose} /></>;
}

describe('Visite Contact', () => {
  it('réunit les deux rubriques dans un seul cadre en mode grouped', async () => {
    render(<TwoTargets spotlightMode="grouped" />);
    await screen.findByRole('dialog');
    expect(document.querySelectorAll('[data-part="tooltip-spotlight-outline"]')).toHaveLength(1);
    const path = document.querySelector('[data-part="tooltip-overlay-backdrop"]')?.getAttribute('d');
    expect(path?.match(/M /g)).toHaveLength(2);
  });
  it('préserve les découpes distinctes par défaut', async () => {
    render(<TwoTargets />);
    await screen.findByRole('dialog');
    expect(document.querySelectorAll('[data-part="tooltip-spotlight-outline"]')).toHaveLength(2);
  });
  it('reste facultative et distincte des guides Wero et Prélèvements', () => {
    expect(contactTourSearch.parse({})).toEqual({});
    expect(contactTourSearch.parse({ guide: 'contact' })).toEqual({ guide: 'contact' });
    expect(contactTourSearch.safeParse({ guide: 'wero' }).success).toBe(false);
    expect(weroTourSearch.safeParse({ guide: 'contact' }).success).toBe(false);
    expect(debitTourSearch.safeParse({ guide: 'contact' }).success).toBe(false);
  });
  it('inclut les deux rubriques dans le parcours clavier et exclut Messagerie', async () => {
    render(<TwoTargets />);
    await screen.findByRole('dialog');
    const first = screen.getByRole('button', { name: 'Contestation' });
    const second = screen.getByRole('button', { name: 'Résiliation' });
    first.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: "Fermer l'aide" }));
  });
  it('ferme avec Échap ou le voile sans déclencher une rubrique', async () => {
    const onClose = vi.fn();
    render(<TwoTargets onClose={onClose} />);
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    const backdrop = document.querySelector('[data-part="tooltip-overlay-backdrop"]');
    if (!backdrop) throw new Error('Voile absent');
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});