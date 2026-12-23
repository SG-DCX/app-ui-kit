import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { AvenirIcon } from '@/components/icons/AvenirIcon';
import { MobileFrame } from '@/components/screens/MobileFrame';
import { useNativeNavigation } from '@/components/screens/native-navigation';
import { LibappHeader } from '@/components/ui/LibappHeader';
import { LibappTile } from '@/components/ui/LibappTile';
import { LibappGroupTile } from '@/components/ui/LibappGroupTile';
import { LibappTabbar } from '@/components/ui/LibappTabbar';
import { LibappToaster } from '@/components/ui/LibappToaster';
import { LibAppDrawer } from '@/components/ui/LibAppDrawer';
import { contactTourSearch, useWeroTour } from '@/components/screens/use-wero-tour';
import { TooltipsSpotlight } from '@/components/ui/TooltipsSpotlight';

export const Route = createFileRoute('/maquettes/contact')({
  validateSearch: contactTourSearch,
  head: () => ({ meta: [
    { title: 'Contact — App SG | App-UI-kit' },
    { name: 'description', content: 'Contact SG : messagerie, rendez-vous, agences et assistance dans le prototype LibApp.' },
    { property: 'og:title', content: 'Contact — App SG | App-UI-kit' },
    { property: 'og:description', content: 'Les accès de contact et d’assistance SG, réunis dans le prototype LibApp.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: Page,
});

function Page() {
  const { guide } = Route.useSearch();
  const tourOpen = guide === 'contact';
  const { mobileRef, targetRef, ready, close, spotlightClass } = useWeroTour(tourOpen, true);
  const groupRef = useRef<HTMLUListElement>(null);
  const complaintRef = useRef<HTMLElement>(null);
  const extraTargets = useMemo(() => [targetRef], [targetRef]);
  useEffect(() => {
    const last = groupRef.current?.lastElementChild;
    complaintRef.current = last instanceof HTMLElement ? last : null;
  }, [tourOpen]);
  const { navigate, onTabChange } = useNativeNavigation();
  const dismissTour = () => close(() => { void navigate({ to: '/maquettes/contact', search: {}, replace: true, resetScroll: false }); });
  const [assistant, setAssistant] = useState(false);
  const [message, setMessage] = useState('');
  const notify = (label: string) => setMessage(`${label} : écran non fourni.`);
  return (
    <MobileFrame mobileRef={mobileRef} previewLabel={tourOpen ? 'Tooltips — Prochain, bientôt développé' : undefined}>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="back-only" title="Contact" onBack={() => void navigate({ to: '/maquettes/accueil' })} />
        <div className="flex flex-col gap-6 px-4 pt-4 pb-12">
          <LibappTile type="SoBot" visualVariant="plain" title="Posez-moi une question" leadingIcon={<AvenirIcon name="contact-assistant" />} onClick={() => setAssistant(true)} />
          <LibappGroupTile ref={groupRef} className="max-w-none" aria-label="Contacts et assistance" items={[
            { title: 'Messagerie', subtitle: 'Tous vos échanges avec SG', visual: <AvenirIcon name="contact-message" />, onClick: () => notify('Messagerie') },
            { title: 'Prendre Rendez-vous', subtitle: 'Échanger avec votre conseiller', visual: <AppIcon name="calendar" size={32} />, onClick: () => notify('Prendre Rendez-vous') },
            { title: 'Agences & distributeurs', subtitle: 'Trouver les adresses et horaires', visual: <AvenirIcon name="contact-location" />, onClick: () => notify('Agences & distributeurs') },
            { title: 'Mes autres contacts', subtitle: 'Services et interlocuteurs utiles', visual: <AvenirIcon name="contact-adviser" />, onClick: () => notify('Mes autres contacts') },
            { title: 'Aide', subtitle: 'Questions fréquentes et assistance', visual: <AvenirIcon name="contact-help" />, onClick: () => notify('Aide') },
            { title: 'Contestation ou réclamation', subtitle: 'Opération, carte, chèque…', visual: <AvenirIcon name="contact-complaint" />, onClick: () => { if (tourOpen) dismissTour(); else notify('Contestation ou réclamation'); } },
          ]} />
          <div ref={targetRef}><LibappTile type="Simple" title="Résilier un produit ou un service" onClick={() => { if (tourOpen) dismissTour(); else notify('Résilier un produit ou un service'); }} /></div>
        </div>
      </div>
      <TooltipsSpotlight className={spotlightClass} open={ready} targetRef={complaintRef} additionalTargetRefs={extraTargets} spotlightMode="grouped" containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez dans contact vos rubriques" position="Bottom" ctaLabel="Fermer" onNext={dismissTour} onClose={dismissTour} />
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="accueil" onTabChange={onTabChange} /></div>
      <LibAppDrawer open={assistant} onClose={() => setAssistant(false)} title="Posez-moi une question"><p className="m-0 py-4">Je veux une attestation d’assurance</p></LibAppDrawer>
      <LibappToaster open={Boolean(message)} message={message} onClose={() => setMessage('')} />
    </MobileFrame>
  );
}