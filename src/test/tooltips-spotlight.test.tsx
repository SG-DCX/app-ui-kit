import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useRef } from 'react';
import { TooltipsSpotlight } from '@/components/ui/TooltipsSpotlight';

function SpotlightDemo({ onNext = () => {}, onClose = () => {}, onTarget = () => {} }) {
  const targetRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={targetRef} onClick={onTarget}>RIB</button>
      <TooltipsSpotlight
        open
        targetRef={targetRef}
        title="RIB sur votre accueil"
        description="Accédez directement à votre RIB."
        step={1}
        totalSteps={2}
        position="Bottom"
        onNext={onNext}
        onClose={onClose}
      />
    </>
  );
}

describe('TooltipsSpotlight', () => {
  it('utilise le voile #010035 à 60 % et dessine une découpe contourée', async () => {
    const { container } = render(<SpotlightDemo />);
    await screen.findByRole('dialog', { name: 'RIB sur votre accueil' });
    const backdrop = document.querySelector('[data-part="tooltip-overlay-backdrop"]');
    const outline = document.querySelector('[data-part="tooltip-spotlight-outline"]');
    expect(backdrop).toHaveAttribute('fill', 'var(--tooltip-overlay-bg)');
    expect(outline).toHaveAttribute('stroke', 'var(--tooltip-spotlight-border)');
    expect(container.querySelector('[data-part="tooltip-spotlight"]')).toBeNull();
  });

  it('place les deux barres système illustratives en blanc au-dessus du voile', async () => {
    render(<SpotlightDemo />);
    await screen.findByRole('dialog');
    expect(document.querySelector('[data-system="statusbar"]')?.className).toContain('--statusbar-text-light');
    expect(document.querySelector('[data-system="home-indicator"] span')?.className).toContain('--home-indicator-bar-light');
  });

  it('conserve les actions Suivant, Fermer et la cible', async () => {
    const onNext = vi.fn();
    const onClose = vi.fn();
    const onTarget = vi.fn();
    render(<SpotlightDemo onNext={onNext} onClose={onClose} onTarget={onTarget} />);
    await screen.findByRole('dialog');
    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    fireEvent.click(screen.getByRole('button', { name: 'RIB' }));
    fireEvent.click(screen.getByRole('button', { name: "Fermer l'aide" }));
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onTarget).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('ferme la visite avec Échap', async () => {
    const onClose = vi.fn();
    render(<SpotlightDemo onClose={onClose} />);
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
