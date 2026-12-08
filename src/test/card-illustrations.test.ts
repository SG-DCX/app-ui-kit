import { describe, expect, it } from 'vitest';
import { getCardIllustration, type CardType } from '@/assets/cards/catalog';

const models: [CardType, string][] = [
  ['Visa', 'visa.jpg'],
  ['Visa Evolution', 'visa-evolution.jpg'],
  ['Visa Premier', 'visa-premier.jpg'],
  ['Visa Infinite', 'visa-infinite.jpg'],
  ['Mastercard', 'mastercard.jpg'],
  ['Gold Mastercard', 'gold-mastercard.jpg'],
  ['Service Eclair CIRRUS', 'service-eclair-cirrus.jpg'],
];

describe('Illustrations officielles par type de carte', () => {
  it.each(models)('%s utilise son illustration dédiée', (type, filename) => {
    expect(getCardIllustration(type).url.split('/').at(-1)).toBe(filename);
  });
  it('ne réutilise pas une image entre deux types', () => {
    expect(new Set(models.map(([type]) => getCardIllustration(type).asset_id)).size).toBe(7);
  });
});