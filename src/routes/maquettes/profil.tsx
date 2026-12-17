import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { MobileFrame } from '@/components/screens/MobileFrame';
import { useNativeNavigation } from '@/components/screens/native-navigation';
import { LibappHeader } from '@/components/ui/LibappHeader';
import { LibappGroupTile } from '@/components/ui/LibappGroupTile';
import { LibappTabbar } from '@/components/ui/LibappTabbar';
import { LibappToaster } from '@/components/ui/LibappToaster';

export const Route = createFileRoute('/maquettes/profil')({
  head: () => ({ meta: [
    { title: 'Profil — Coordonnées et identité | App-UI-kit' },
    { name: 'description', content: 'Profil de l’app native : coordonnées, identité et résidence fiscale avec le kit LibApp.' },
    { property: 'og:title', content: 'Profil — Coordonnées et identité | App-UI-kit' },
    { property: 'og:description', content: 'Maquette Profil accessible depuis le Menu, réalisée avec les composants LibApp.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: Page,
});

function Page() {
  const { navigate, onTabChange } = useNativeNavigation();
  const [unavailable, setUnavailable] = useState('');
  const notify = (label: string) => setUnavailable(`${label} : écran non fourni.`);
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="back-only" title="Profil" onBack={() => void navigate({ to: '/maquettes/menu' })} />
        <div className="px-4 pt-4">
          <LibappGroupTile aria-label="Profil" visualVariant="plain" showText={false} items={[
            { title: 'Coordonnées', visual: <AppIcon name="home" size={24} />, onClick: () => notify('Coordonnées') },
            { title: 'Identité', visual: <AppIcon name="user" size={24} />, onClick: () => notify('Identité') },
            { title: 'Résidence fiscale', visual: <AppIcon name="home-euro" size={24} />, onClick: () => notify('Résidence fiscale') },
          ]} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="accueil" onTabChange={onTabChange} /></div>
      <LibappToaster open={Boolean(unavailable)} message={unavailable} onClose={() => setUnavailable('')} />
    </MobileFrame>
  );
}