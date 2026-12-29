import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { AppIcon, isSuppliedTileChevron } from '@/components/icons/AppIcon';
import { getSheetArtwork } from '@/components/icons/icon-sheet';

afterEach(cleanup);

const original = new DOMParser().parseFromString(readFileSync('src/assets/icons/Chevron_right.svg', 'utf8'), 'image/svg+xml');

describe('Chevron des tuiles fourni', () => {
  for (const variant of ['outline', 'compact'] as const) {
    it(`utilise exactement le tracé fourni au lieu de la planche en ${variant}`, () => {
      const { container } = render(<AppIcon name="chevron-right" size={16} variant={variant} />);
      const path = container.querySelector('path');
      expect(path?.getAttribute('d')).toBe(original.querySelector('path')?.getAttribute('d'));
      expect(path?.getAttribute('fill')).toBe('currentColor');
      expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 16 16');
      expect(container.querySelectorAll('path')).toHaveLength(1);
      expect(original.querySelector('path')?.getAttribute('fill')).toBe('#545454');
    });
  }
  it('ne remplace aucune autre taille ni direction', () => {
    expect(isSuppliedTileChevron('chevron-right', 16)).toBe(true);
    for (const size of [24, 32, 48, 64] as const) {
      expect(isSuppliedTileChevron('chevron-right', size)).toBe(false);
    }
    for (const name of ['chevron-down', 'chevron-up'] as const) {
      expect(isSuppliedTileChevron(name, 16)).toBe(false);
    }
    const { container } = render(<AppIcon name="chevron-right" size={24} />);
    const historical = new DOMParser().parseFromString(`<svg>${getSheetArtwork('chevron-right', 'outline', 24)?.body ?? ''}</svg>`, 'image/svg+xml');
    expect(container.querySelector('path')?.getAttribute('d')).toBe(historical.querySelector('path')?.getAttribute('d'));
  });
  it('dessine le chevron gauche en symétrique exact du droit', () => {
    const numbers = (name: 'chevron-left' | 'chevron-right') => {
      const { container } = render(<AppIcon name={name} size={16} variant="compact" />);
      return (container.querySelector('path')?.getAttribute('d')?.match(/\d+(\.\d+)?/g) ?? []).map(Number);
    };
    const bounds = (values: number[], axis: 0 | 1) => {
      const axisValues = values.filter((_, i) => i % 2 === axis);
      return [Math.min(...axisValues), Math.max(...axisValues)] as const;
    };
    const left = numbers('chevron-left');
    const right = numbers('chevron-right');
    expect(left).toHaveLength(right.length);
    expect(bounds(left, 0)[0]).toBeCloseTo(16 - bounds(right, 0)[1], 2);
    expect(bounds(left, 0)[1]).toBeCloseTo(16 - bounds(right, 0)[0], 2);
    expect(bounds(left, 1)[0]).toBeCloseTo(bounds(right, 1)[0], 2);
    expect(bounds(left, 1)[1]).toBeCloseTo(bounds(right, 1)[1], 2);
  });
  it('partage le gris des chevrons entre les sources CSS et W3C', () => {
    const css = readFileSync('src/tokens.css', 'utf8');
    const tokens = JSON.parse(readFileSync('src/tokens.w3c.json', 'utf8'));
    expect(css).toContain('--widget-chevron: var(--color-icon-secondary);');
    expect(css).toContain('--grouptile-chevron-color: var(--color-icon-secondary);');
    expect(tokens.component.widget.chevron.$value).toBe('{semantic.color.icon.secondary}');
    expect(tokens.component.grouptile["chevron-color"].$value).toBe('{semantic.color.icon.secondary}');
  });
});