import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { AppIcon, isAppIconAvailable } from '@/components/icons/AppIcon';
import { LibappTile } from '@/components/ui/LibappTile';
import { LibappHeader } from '@/components/ui/LibappHeader';

describe('Header de la jauge avant connexion', () => {
  it('conserve le logo accessible sans titre, onglets ou actions', () => {
    render(<LibappHeader variant="preconnection" title="Mes comptes" onBack={() => {}} onLogout={() => {}} />);
    expect(screen.getByRole('img', { name: 'SG — L’avenir c’est vous' })).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('transmet les attributs HTML et la ref à l’en-tête', () => {
    const ref = createRef<HTMLElement>();
    render(<LibappHeader variant="preconnection" ref={ref} aria-label="Accueil avant connexion" />);
    expect(ref.current).toBe(screen.getByRole('banner', { name: 'Accueil avant connexion' }));
  });

  it('affiche logo fourni, informations et cloche avec 2 notifications non lues', () => {
    const onInfo = vi.fn();
    const onNotifications = vi.fn();
    render(<LibappHeader variant="preconnection-actions" logo={<img alt="SG Auvergne Rhône Alpes" src="" />} notificationCount={2} onInfo={onInfo} onNotifications={onNotifications} />);
    expect(screen.getByRole('img', { name: 'SG Auvergne Rhône Alpes' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Informations' }));
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, 2 non lues' }));
    expect(onInfo).toHaveBeenCalledTimes(1);
    expect(onNotifications).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[data-part="notification-badge"]')?.textContent).toBe('2');
  });

  it('n’affiche pas de pastille sans notification', () => {
    render(<LibappHeader variant="preconnection-actions" />);
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument();
    expect(document.querySelector('[data-part="notification-badge"]')).toBeNull();
  });

  it('remplace le chevron de la tuile par le pictogramme fourni', () => {
    render(<LibappTile type="SoBot" title="Poser une question à SG IA" leadingIcon={<AppIcon name="sg-ia" size={32} />} trailingIcon={<AppIcon name="chevron-up" size={24} label="Ouvrir" />} />);
    expect(screen.getByRole('img', { name: 'Ouvrir' })).toBeInTheDocument();
    expect(isAppIconAvailable('sg-ia', 32)).toBe(true);
    expect(isAppIconAvailable('sg-ia', 24)).toBe(false);
  });
});
