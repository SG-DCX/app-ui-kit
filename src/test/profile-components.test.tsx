import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { LibappHeader } from '@/components/ui/LibappHeader';
import { LibappGroupTile } from '@/components/ui/LibappGroupTile';
import { LibappTile } from '@/components/ui/LibappTile';
import { LibappToaster } from '@/components/ui/LibappToaster';

afterEach(cleanup);
describe('Profil et ajustements du Menu', () => {
  it('le retour seul déclenche le retour sans autres actions', () => {
    const back = vi.fn();
    render(<LibappHeader variant="back-only" title="Profil" onBack={back} />);
    fireEvent.click(screen.getByRole('button', { name: 'Retour' }));
    expect(back).toHaveBeenCalledOnce();
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
  it('transmet séparément les trois choix du Profil', () => {
    const action = vi.fn();
    const labels = ['Coordonnées', 'Identité', 'Résidence fiscale'];
    render(<LibappGroupTile visualVariant="plain" showText={false} items={labels.map(title => ({ title, onClick: () => action(title) }))} />);
    for (const label of labels) {
      fireEvent.click(screen.getByRole('button', { name: label }));
      expect(action).toHaveBeenLastCalledWith(label);
    }
    expect(action).toHaveBeenCalledTimes(3);
  });
  it('la tuile simple expose une vraie action clavier', () => {
    const action = vi.fn();
    render(<LibappTile type="Simple" title="Informations légales" onClick={action} />);
    fireEvent.click(screen.getByRole('button', { name: 'Informations légales' }));
    expect(action).toHaveBeenCalledOnce();
  });
  it('la hauteur de la tuile simple est 54 px dans les deux sources', () => {
    const css = readFileSync('src/tokens.css', 'utf8');
    const w3c = JSON.parse(readFileSync('src/tokens.w3c.json', 'utf8'));
    expect(css).toMatch(/--tile-simple-height:\s*var\(--primitive-dimension-54\);/);
    expect(w3c.component.tile["simple-height"].$value).toBe("{primitive.dimension.54}");
  });
  it('utilise Info par défaut comme le catalogue', () => {
    render(<LibappToaster open message="Documents : écran non fourni." duration={0} onClose={() => {}} />);
    expect(screen.getByRole('status')).toHaveClass('bg-[var(--color-bg-status-info)]');
  });
});