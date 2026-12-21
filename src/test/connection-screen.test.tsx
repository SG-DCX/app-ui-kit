import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ConnectionScreen } from '@/components/screens/ConnectionScreen';

beforeEach(() => vi.stubGlobal('ResizeObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
}));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe('Connexion de démonstration', () => {
  it('exige un identifiant et conserve Valider actif', () => {
    const success = vi.fn();
    render(<ConnectionScreen onSuccess={success} />);
    const validate = screen.getByRole('button', { name: 'Valider' });
    expect(validate).not.toBeDisabled();
    fireEvent.click(validate);
    expect(screen.getByRole('alert')).toHaveTextContent('Saisissez votre identifiant.');
    expect(success).not.toHaveBeenCalled();
  });
  it('partage la saisie entre le champ et le clavier et efface un chiffre', () => {
    render(<ConnectionScreen onSuccess={vi.fn()} />);
    const input = screen.getByRole('textbox', { name: 'Quel est votre identifiant ?' });
    fireEvent.change(input, { target: { value: '12a' } });
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 3' }));
    expect(input).toHaveValue('123');
    fireEvent.click(screen.getByRole('button', { name: 'Effacer le dernier chiffre' }));
    expect(input).toHaveValue('12');
  });
  it('ouvre l’accueil dès qu’un identifiant est validé, sans étape code secret', () => {
    const success = vi.fn();
    render(<ConnectionScreen onSuccess={success} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '12345678' } });
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(success).toHaveBeenCalledOnce();
    expect(screen.queryByRole('heading', { name: 'Saisissez votre code secret' })).not.toBeInTheDocument();
  });
});
