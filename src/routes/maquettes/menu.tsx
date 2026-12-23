import { useWeroTour } from "@/components/screens/use-wero-tour";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { MenuRelocatedInfo } from "@/components/screens/Gaps";
import { LibappProfileCard } from "@/components/ui/LibappProfileCard";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappGroupTile } from "@/components/ui/LibappGroupTile";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibappToaster } from "@/components/ui/LibappToaster";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { useNativeNavigation } from "@/components/screens/native-navigation";

export const Route = createFileRoute("/maquettes/menu")({
  head: () => ({ meta: [{ title: "Maquette — Menu | App-UI-kit" }, { name: "description", content: "Menu du client." }, { property: "og:title", content: "Maquette — Menu | App-UI-kit" }, { property: "og:description", content: "Menu du client avec liens et tuiles LibApp." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

const ITEMS = [
  ["file-euro", "Documents", "RIB • Relevés • Documents à signer"],
  ["shield", "Connexion & Sécurité", "Pass sécurité • Code secret • Biométrie"],
  ["settings", "Paramètres", "Notifications • Jauge • Accueil"],
  ["euro-circle", "Produits & Services", "Jeune • Voyage • Retraite • Famille"],
] as const;

function Page() {
  const { mobileRef, depart } = useWeroTour(false);
  const { navigate, onTabChange } = useNativeNavigation();
  const [dismissed, setDismissed] = useState(false);
  const [unavailable, setUnavailable] = useState('');
  const [relocationGuide, setRelocationGuide] = useState<'wero' | 'prelevements' | 'contact'>('wero');
  const notify = (name: string) => setUnavailable(`${name} : écran non fourni.`);
  return (
    <MobileFrame mobileRef={mobileRef}>
      <div className="flex-1 pb-[92px]" data-relocation-guide={relocationGuide}>
        <LibappHeader variant="logout-only" title="Menu" onLogout={() => void navigate({ to: "/maquettes/jauge" })} />
        <div className="bg-[var(--color-bg-brand-light)] px-4 py-4">
          <LibappProfileCard name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" onClick={() => void navigate({ to: "/maquettes/profil" })} />
        </div>
        <div className="flex flex-col gap-6 px-4 py-6">
          <LibappGroupTile
            className="max-w-none"
            aria-label="Menu"
            items={ITEMS.map(([icon, title, sub]) => ({ title, subtitle: sub, visual: <AppIcon name={icon} size={32} />, onClick: () => notify(title) }))}
          />
          <LibappTile type="Simple" title="Informations légales" onClick={() => notify('Informations légales')} />
          {!dismissed && <MenuRelocatedInfo onDismiss={() => setDismissed(true)} onAction={(label) => {
            if (label === "Retrouver Wero") {
              setRelocationGuide('wero');
              depart("accueil", () => { void navigate({ to: "/maquettes/accueil", search: { guide: "wero" } }); });
            } else if (label === "Retrouver Prélèvements") {
              setRelocationGuide('prelevements');
              depart("accueil", () => { void navigate({ to: "/maquettes/compte", search: { guide: "prelevements" } }); });
            } else if (label === "Contestation, réclamation, résiliation") {
              setRelocationGuide('contact');
              depart('contact', () => { void navigate({ to: '/maquettes/contact', search: { guide: 'contact' } }); });
            } else notify(label);
          }} />}
          <p className="m-0 text-center text-[12px] text-[var(--color-text-secondary)]">V.5.18.4 (51841742)</p>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="menu" onTabChange={onTabChange} /></div>
      <LibappToaster open={Boolean(unavailable)} message={unavailable} onClose={() => setUnavailable('')} />
    </MobileFrame>
  );
}
