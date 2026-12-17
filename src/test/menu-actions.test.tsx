import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MenuRelocatedInfo } from '@/components/screens/Gaps';
import { LibappProfileCard } from '@/components/ui/LibappProfileCard';

afterEach(cleanup);

describe('Actions du Menu', () => {
  it('déclenche la fermeture de l’encart sans déclencher de lien', () => {
    const onDismiss = vi.fn();
    const onAction = vi.fn();
    render(<MenuRelocatedInfo onDismiss={onDismiss} onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'Fermer Rubriques déplacées' }));
    expect(onDismiss).toHaveBeenCalledOnce();
    expect(onAction).not.toHaveBeenCalled();
  });
  it('transmet séparément chaque action de l’encart', () => {
    const onAction = vi.fn();
    render(<MenuRelocatedInfo onDismiss={() => {}} onAction={onAction} />);
    for (const label of ['Retrouver Wero', 'Retrouver Prélèvements', 'Contestation, réclamation, résiliation']) {
      fireEvent.click(screen.getByRole('button', { name: label }));
      expect(onAction).toHaveBeenLastCalledWith(label);
    }
    expect(onAction).toHaveBeenCalledTimes(3);
  });
  it('ouvre le profil par une action accessible', () => {
    const onClick = vi.fn();
    render(<LibappProfileCard name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: /Camille Rosaline/ }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});