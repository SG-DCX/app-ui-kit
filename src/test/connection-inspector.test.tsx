import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ConnectionScreen } from '@/components/screens/ConnectionScreen';
import { CONNECTION_SCENARIOS } from '@/components/screens/connection-inspector-data';

beforeEach(() => vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Simulation de Connexion', () => {
  it('le cas initial garde la validation active et refuse le champ vide', () => {
    const success = vi.fn();
    render(<ConnectionScreen initialState={CONNECTION_SCENARIOS.initial} onSuccess={success} />);
    expect(screen.getByRole('textbox')).toHaveValue('');
    const button = screen.getByRole('button', { name: 'Valider' });
    expect(button).not.toBeDisabled();
    fireEvent.click(button);
    expect(success).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });
  it('le cas valide conserve huit chiffres et les zéros initiaux', () => {
    const success = vi.fn();
    render(<ConnectionScreen initialState={CONNECTION_SCENARIOS.valid} onSuccess={success} />);
    expect(screen.getByRole('textbox')).toHaveValue('00123456');
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(success).toHaveBeenCalledOnce();
  });
  it('le cas erreur conserve sept chiffres puis efface l’erreur dès correction', () => {
    render(<ConnectionScreen initialState={CONNECTION_SCENARIOS.error} onSuccess={vi.fn()} />);
    expect(screen.getByRole('textbox')).toHaveValue('1234567');
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 8' }));
    expect(screen.getByRole('textbox')).toHaveValue('12345678');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid', 'true');
  });
  it('le cas oublié ouvre la notice et le second appui la masque', () => {
    render(<ConnectionScreen initialState={CONNECTION_SCENARIOS.forgotten} onSuccess={vi.fn()} />);
    expect(document.querySelector('.connection-notice')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Identifiant oublié' }));
    expect(document.querySelector('.connection-notice')).toBeNull();
  });
});