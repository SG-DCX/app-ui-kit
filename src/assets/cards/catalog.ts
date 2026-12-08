import visa from './visa.jpg.asset.json';
import visaEvolution from './visa-evolution.jpg.asset.json';
import visaPremier from './visa-premier.jpg.asset.json';
import visaInfinite from './visa-infinite.jpg.asset.json';
import mastercard from './mastercard.jpg.asset.json';
import goldMastercard from './gold-mastercard.jpg.asset.json';
import serviceEclairCirrus from './service-eclair-cirrus.jpg.asset.json';

/** Official DCX illustrations from Cartes_1.pdf; no synthetic fallback. */
export const cardIllustrations = {
  'Visa': visa,
  'Visa Evolution': visaEvolution,
  'Visa Premier': visaPremier,
  'Visa Infinite': visaInfinite,
  'Mastercard': mastercard,
  'Gold Mastercard': goldMastercard,
  'Service Eclair CIRRUS': serviceEclairCirrus,
} as const;

export type CardType = keyof typeof cardIllustrations;

export function getCardIllustration(type: CardType) {
  return cardIllustrations[type];
}