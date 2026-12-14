import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { LibappHeader } from '@/components/ui/LibappHeader';
import { LibappTabbar } from '@/components/ui/LibappTabbar';

describe('barres système', () => {
  it('le header contient la barre de statut', () => {
    const { container } = render(<LibappHeader variant="search-actions" />);
    expect(container.querySelector('[data-system="statusbar"]')).not.toBeNull();
  });
  it('la tab bar contient le home indicator et des libellés 13 px', () => {
    const { container, getByText } = render(<LibappTabbar activeTab="accueil" onTabChange={() => {}} />);
    expect(container.querySelector('[data-system="home-indicator"]')).not.toBeNull();
    expect(getByText('Menu').className).toContain('--tabbar-label-font-size');
  });
});
