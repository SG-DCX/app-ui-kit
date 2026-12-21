import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { avenirIconEntries, getAvenirArtwork } from '@/components/icons/avenir-icons';
import { appIconNames } from '@/components/icons/AppIcon';
import manifest from '@/components/icons/avenir/contact-extraction.json';

describe('Pictogrammes Contact fournis', () => {
  it('classe les six dessins extraits comme Avenir, séparés des App officiels', () => {
    expect(manifest.map(entry => entry.name)).toEqual(['contact-assistant', 'contact-message', 'contact-location', 'contact-adviser', 'contact-help', 'contact-complaint']);
    for (const entry of manifest) {
      expect(avenirIconEntries.find(icon => icon.name === entry.name)?.source).toBe('extracted-from-supplied-svg');
      expect(appIconNames).not.toContain(entry.name);
    }
  });
  it('préserve les tracés source à 32 px sans extraire les textes de l’écran', () => {
    const source = readFileSync(resolve('src/assets/icons/Reco.svg'), 'utf8');
    for (const entry of avenirIconEntries.filter(icon => icon.source === 'extracted-from-supplied-svg')) {
      const artwork = getAvenirArtwork(entry.name);
      expect(artwork).toBeTruthy();
      const paths = [...(artwork ?? '').matchAll(/ d="([^"]+)"/g)];
      expect(paths.length).toBeGreaterThan(0);
      for (const path of paths) expect(source).toContain(`d="${path[1]}"`);
    }
  });
});