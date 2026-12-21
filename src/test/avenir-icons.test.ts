import { describe, expect, it } from 'vitest';
import { appIconNames } from '@/components/icons/AppIcon';
import { avenirIconEntries, AVENIR_ICON_SOURCE, AVENIR_ICON_STATUS, AVENIR_ICON_SIZES, getAvenirArtwork } from '@/components/icons/avenir-icons';

describe('Références Avenir reconstituées', () => {
  it('classe les quatre reconstitutions comme Avenir à revoir, jamais comme App officiel', () => {
    expect(avenirIconEntries.filter(entry => entry.source === 'reconstructed-from-reference').map(entry => entry.name)).toEqual(['international', 'pel', 'transfer-tracking', 'transfer-limit']);
    expect(AVENIR_ICON_SOURCE).toBe('reconstructed-from-reference');
    expect(AVENIR_ICON_STATUS).toBe('to-review');
    for (const entry of avenirIconEntries) expect(appIconNames).not.toContain(entry.name);
  });
  it('limite les reconstitutions à la taille préparée de 32 px', () => {
    expect(AVENIR_ICON_SIZES).toEqual([32]);
    for (const entry of avenirIconEntries) expect(getAvenirArtwork(entry.name)).toBeTruthy();
  });
  it('partage le même dessin de plafonds pour virements et Wero', () => {
    expect(avenirIconEntries.find(entry => entry.name === 'transfer-limit')?.usage).toBe('Plafond virements · Plafond Wero');
  });
});