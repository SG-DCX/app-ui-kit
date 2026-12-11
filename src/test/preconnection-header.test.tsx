import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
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
});