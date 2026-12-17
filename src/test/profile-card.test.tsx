import { createRef } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LibappProfileCard } from '@/components/ui/LibappProfileCard';

afterEach(cleanup);

it('transmet la ref et les attributs de navigation au bouton accessible', () => {
  const ref = createRef<HTMLButtonElement>();
  const onClick = vi.fn();
  render(<LibappProfileCard ref={ref} name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" aria-label="Ouvrir mon profil" onClick={onClick} />);
  const button = screen.getByRole('button', { name: 'Ouvrir mon profil' });
  expect(ref.current).toBe(button);
  ref.current?.focus();
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledOnce();
});

it('garde les actions complémentaires indépendantes de la navigation du profil', () => {
  const openProfile = vi.fn();
  const openDetails = vi.fn();
  render(<LibappProfileCard name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" onClick={openProfile}><button type="button" onClick={openDetails}>Détails de connexion</button></LibappProfileCard>);
  fireEvent.click(screen.getByRole('button', { name: 'Détails de connexion' }));
  expect(openDetails).toHaveBeenCalledOnce();
  expect(openProfile).not.toHaveBeenCalled();
});