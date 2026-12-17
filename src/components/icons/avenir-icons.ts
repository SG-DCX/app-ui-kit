export const avenirIconEntries = [
  { name: 'international', label: 'Virement International', usage: 'Virement International' },
  { name: 'pel', label: 'Virement PEL', usage: 'Virement PEL' },
  { name: 'transfer-tracking', label: 'Suivi virements', usage: 'Suivi virements' },
  { name: 'transfer-limit', label: 'Plafonds', usage: 'Plafond virements · Plafond Wero' },
] as const;

export type AvenirIconName = (typeof avenirIconEntries)[number]['name'];
export const AVENIR_ICON_SOURCE = 'reconstructed-from-reference' as const;
export const AVENIR_ICON_STATUS = 'to-review' as const;
export const AVENIR_ICON_SIZES = [32] as const;

const drawings = import.meta.glob('./avenir/32/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function getAvenirArtwork(name: AvenirIconName) {
  return drawings[`./avenir/32/${name}.svg`]?.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}