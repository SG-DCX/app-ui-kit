import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { readFileSync, readdirSync } from 'node:fs';
import { AppIcon, appIconNames, isAppIconAvailable } from '@/components/icons/AppIcon';
import { getSheetArtwork, iconSheetEntries } from '@/components/icons/icon-sheet';

afterEach(cleanup);
describe('Planche SVG individuelle', () => {
  it('conserve les 731 groupes source dans 149 séries sans perte ni doublon', () => {
    const groups = iconSheetEntries.flatMap(entry => entry.groups);
    expect(groups).toHaveLength(731);
    expect(iconSheetEntries).toHaveLength(149);
    expect(new Set(groups.map(group => group.sourceId)).size).toBe(731);
    expect(new Set(groups.map(group => group.index)).size).toBe(731);
    expect([16, 24, 32, 48, 64].flatMap(size => readdirSync(`src/components/icons/sheet/${size}`).filter(f => f.endsWith('.svg')))).toHaveLength(731);
  });
  it('tous les dessins sont nommés et accessibles par leur version et taille source', () => {
    for (const entry of iconSheetEntries) {
      expect(entry.confirmed, entry.id).toBe(true);
      expect(appIconNames, entry.name).toContain(entry.name);
      for (const size of Object.keys(entry.sizes)) {
        const drawing = getSheetArtwork(entry.name, entry.variant, Number(size));
        expect(drawing?.body, `${entry.id}/${size}`).toContain('<path');
      }
    }
  });
  it('préserve exactement chaque chemin original et ses références de découpe', () => {
    const original = new DOMParser().parseFromString(readFileSync('src/assets/icons/Icons.svg', 'utf8'), 'image/svg+xml');
    for (const entry of iconSheetEntries) for (const group of entry.groups) {
      const svg = readFileSync(`src/components/icons/sheet/${group.file}`, 'utf8');
      const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');
      const sourceGroup = original.querySelector(`g[clip-path="url(#${group.sourceId})"]`);
      const extractedGroup = parsed.querySelector(`g[clip-path="url(#${group.sourceId})"]`);
      expect([...extractedGroup?.querySelectorAll('path') ?? []].map(p => p.getAttribute('d')), group.sourceId).toEqual([...sourceGroup?.querySelectorAll('path') ?? []].map(p => p.getAttribute('d')));
      for (const match of svg.matchAll(/url\(#([^)]+)\)/g)) {
        const id = match[1];
        expect(parsed.querySelector(`[id="${id}"]`), `${group.sourceId}/${id}`).not.toBeNull();
      }
      expect(parsed.querySelectorAll('parsererror')).toHaveLength(0);
    }
  });
  it('ne synthétise pas les tailles absentes du chevron compact', () => {
    expect(getSheetArtwork('chevron-right', 'compact', 16)).toBeDefined();
    expect(getSheetArtwork('chevron-right', 'compact', 24)).toBeDefined();
    expect(getSheetArtwork('chevron-right', 'compact', 32)).toBeUndefined();
    expect(isAppIconAvailable('chevron-right', 32, 'compact')).toBe(false);
    expect(isAppIconAvailable('chevron-right', 16, 'compact')).toBe(true);
    expect(isAppIconAvailable('users-add', 32)).toBe(false);
  });
  it('isole les définitions entre deux instances avec masques', () => {
    const { container } = render(<><AppIcon name="rocket" size={24} /><AppIcon name="rocket" size={24} /></>);
    const ids = [...container.querySelectorAll('[id]')].map(node => node.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    for (const svg of container.querySelectorAll('svg')) {
      for (const match of svg.innerHTML.matchAll(/url\(#([^)]+)\)/g)) {
        expect(svg.querySelector(`[id="${match[1]}"]`)).not.toBeNull();
      }
    }
  });
});