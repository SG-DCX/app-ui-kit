import { fireEvent, render, screen } from '@testing-library/react';
import { LibappInput } from '@/components/ui/LibappInput';
import { LibappSearchbar } from '@/components/ui/LibappSearchbar';
import { vi } from 'vitest';

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});
afterEach(() => vi.unstubAllGlobals());

 describe('Info-bulles des champs', () => {
  it('reste optionnelle', () => {
    render(<LibappInput label="Montant" value="" onChange={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Information sur Montant' })).not.toBeInTheDocument();
  });
  it('ouvre et ferme l’aide sans perdre la description ni l’erreur du champ', async () => {
    render(<LibappInput label="Montant" value="" onChange={() => {}} infoText="Montant hors frais." state="Error" errorMessage="Montant requis." />);
    expect(screen.getByRole('textbox', { name: 'Montant' })).toHaveAccessibleDescription('Montant hors frais. Montant requis.');
    const trigger = screen.getByRole('button', { name: 'Information sur Montant' });
    fireEvent.click(trigger);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Montant hors frais.');
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
  it('associe l’aide à la recherche autonome mais ne l’ajoute pas dans le header', () => {
    const { rerender } = render(<LibappSearchbar label="Recherche" value="" onChange={() => {}} infoText="Par bénéficiaire." />);
    expect(screen.getByRole('searchbox', { name: 'Recherche' })).toHaveAccessibleDescription('Par bénéficiaire.');
    expect(screen.getByRole('button', { name: 'Information sur Recherche' })).toBeInTheDocument();
    rerender(<LibappSearchbar label="Recherche" value="" onChange={() => {}} context="header" infoText="Par bénéficiaire." />);
    expect(screen.queryByRole('button', { name: 'Information sur Recherche' })).not.toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Recherche' })).not.toHaveAttribute('aria-describedby');
  });
});
