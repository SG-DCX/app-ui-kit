export const avenirIconEntries = [
  { name: 'international', label: 'Virement International', usage: 'Virement International', source: 'reconstructed-from-reference' },
  { name: 'pel', label: 'Virement PEL', usage: 'Virement PEL', source: 'reconstructed-from-reference' },
  { name: 'transfer-tracking', label: 'Suivi virements', usage: 'Suivi virements', source: 'reconstructed-from-reference' },
  { name: 'transfer-limit', label: 'Plafonds', usage: 'Plafond virements · Plafond Wero', source: 'reconstructed-from-reference' },
  { name: 'contact-assistant', label: 'Assistant Contact', usage: 'Contact · Assistant Contact', source: 'extracted-from-supplied-svg' },
  { name: 'contact-message', label: 'Messagerie', usage: 'Contact · Messagerie', source: 'extracted-from-supplied-svg' },
  { name: 'contact-location', label: 'Agences & distributeurs', usage: 'Contact · Agences & distributeurs', source: 'extracted-from-supplied-svg' },
  { name: 'contact-adviser', label: 'Mes autres contacts', usage: 'Contact · Mes autres contacts', source: 'extracted-from-supplied-svg' },
  { name: 'contact-help', label: 'Aide', usage: 'Contact · Aide', source: 'extracted-from-supplied-svg' },
  { name: 'contact-complaint', label: 'Contestation ou réclamation', usage: 'Contact · Contestation ou réclamation', source: 'extracted-from-supplied-svg' },
  { name: 'direct-debit', label: 'Prélèvements', usage: 'Compte bancaire · Prélèv.', source: 'supplied-svg' },
] as const;

export type AvenirIconName = (typeof avenirIconEntries)[number]['name'];
export const AVENIR_ICON_SOURCE = 'reconstructed-from-reference' as const;
export const AVENIR_ICON_STATUS = 'to-review' as const;
export const AVENIR_ICON_SIZES = [32] as const;

const drawings = import.meta.glob('./avenir/32/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function getAvenirArtwork(name: AvenirIconName) {
  return drawings[`./avenir/32/${name}.svg`]?.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}