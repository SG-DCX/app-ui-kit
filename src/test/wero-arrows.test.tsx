import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { AppIcon, APP_ICON_SIZES, appIconNames, isAppIconAvailable } from '@/components/icons/AppIcon';

afterEach(cleanup);

describe('Flèches Wero fournies', () => {
  for (const direction of ['down', 'up'] as const) {
    const name = `arrow-${direction}` as const;
    it(`préserve le tracé original de la flèche ${direction}`, () => {
      const original = new DOMParser().parseFromString(readFileSync(`src/assets/icons/wero-${name}.svg`, 'utf8'), 'image/svg+xml');
      const { container } = render(<AppIcon name={name} size={32} />);
      expect(container.querySelector('path')?.getAttribute('d')).toBe(original.querySelector('path')?.getAttribute('d'));
      expect(original.documentElement.getAttribute('viewBox')).toBe('0 0 17 20');
    });
    it(`expose ${name} dans la bibliothèque uniquement dans sa zone fournie de 32 px`, () => {
      expect(appIconNames).toContain(name);
      for (const size of APP_ICON_SIZES) {
        expect(isAppIconAvailable(name, size)).toBe(size === 32);
        expect(isAppIconAvailable(name, size, 'flattened')).toBe(false);
      }
    });
  }
});