import { describe, expect, it } from 'vitest';
import { getTabbarIconVariant, type TabbarIconName } from '@/components/icons/TabbarIcon';

const names: TabbarIconName[] = ['home', 'transfers', 'cards', 'sg-ia', 'menu', 'contact'];

describe('États des icônes officielles de tabbar', () => {
  it.each(names)('%s utilise la variante filaire par défaut', (name) => {
    expect(getTabbarIconVariant(name, false)).toBe(`${name}-outline`);
  });
  it.each(names)('%s utilise la variante pleine à la sélection', (name) => {
    expect(getTabbarIconVariant(name, true)).toBe(`${name}-filled`);
  });
});