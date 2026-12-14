import { describe, expect, it } from 'vitest';
import { capCarouselTiles, formatFrenchSpacing, validateRevive } from '@/lib/revive-rules';

describe('règles Revive', () => {
  it('limite le carrousel à 5 tuiles', () => {
    expect(capCarouselTiles([1, 2, 3, 4, 5, 6, 7])).toHaveLength(5);
  });
  it('rend insécable l’espace avant le point d’exclamation et après «', () => {
    expect(formatFrenchSpacing('profitez-en !')).toBe('profitez-en\u00a0!');
    expect(formatFrenchSpacing('« offre')).toBe('«\u00a0offre');
  });
  it('refuse un bouton avec un tag', () => {
    expect(validateRevive({ hasVisual: true, title: 'Titre', tag: 'Nouveau', cta: 'Voir' })).toContain('Avec un tag, pas de bouton.');
  });
  it('refuse un bouton avec une mention légale', () => {
    expect(validateRevive({ hasVisual: false, title: 'Titre', legal: 'Mention', cta: 'Voir' })).toContain('Avec une mention légale, pas de bouton.');
  });
  it('limite le bouton à 12 caractères', () => {
    expect(validateRevive({ hasVisual: true, title: 'Titre', cta: 'Treize lettre' })).toHaveLength(1);
    expect(validateRevive({ hasVisual: true, title: 'Titre', cta: 'Découvrir' })).toEqual([]);
  });
  it('limite le titre sans visuel à 38 caractères', () => {
    expect(validateRevive({ hasVisual: false, title: 'x'.repeat(39) })[0]).toMatch('38');
  });
});
