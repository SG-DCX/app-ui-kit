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
    expect(screen.getByRole('alert')).toHaveTextContent('Votre identifiant doit comporter exactement 8 chiffres.');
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
  it('refuse un identifiant de 7 chiffres', () => {
    const success = vi.fn();
    render(<ConnectionScreen onSuccess={success} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '1234567' } });
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(success).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });
  it('n’ajoute pas de neuvième chiffre depuis le clavier du prototype', () => {
    render(<ConnectionScreen onSuccess={vi.fn()} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '12345678' } });
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 9' }));
    expect(screen.getByRole('textbox')).toHaveValue('12345678');
  });
  it('limite aussi une valeur collée à 8 chiffres', () => {
    render(<ConnectionScreen onSuccess={vi.fn()} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '1234567890' } });
    expect(screen.getByRole('textbox')).toHaveValue('12345678');
  });
  it('préserve les zéros initiaux et accepte huit chiffres', () => {
    const success = vi.fn();
    render(<ConnectionScreen onSuccess={success} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '00123456' } });
    expect(screen.getByRole('textbox')).toHaveValue('00123456');
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(success).toHaveBeenCalledOnce();
  });
  it('rend la saisie incomplète après effacement', () => {
    const success = vi.fn();
    render(<ConnectionScreen onSuccess={success} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '12345678' } });
    fireEvent.click(screen.getByRole('button', { name: 'Effacer le dernier chiffre' }));
    expect(screen.getByRole('textbox')).toHaveValue('1234567');
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(success).not.toHaveBeenCalled();
  });
});
