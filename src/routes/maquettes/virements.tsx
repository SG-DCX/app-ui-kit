import { TooltipsSpotlight } from "@/components/ui/TooltipsSpotlight";
import { useWeroTour, weroTourSearch } from "@/components/screens/use-wero-tour";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AvenirIcon } from "@/components/icons/AvenirIcon";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { useNativeNavigation } from "@/components/screens/native-navigation";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { LibappToaster } from "@/components/ui/LibappToaster";
import { TransferMenuTile } from "@/components/screens/Gaps";

const TITLE = "Maquette — Virements | App-UI-kit";
const DESCRIPTION = "Menu natif des virements : paiement mobile, international, PEL, suivi, bénéficiaires et plafonds.";
export const Route = createFileRoute("/maquettes/virements")({
  validateSearch: weroTourSearch,
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});
function Page() {
  const { guide } = Route.useSearch();
  const tourOpen = guide === "wero";
  const { mobileRef, targetRef, ready, close, spotlightClass } = useWeroTour(tourOpen);
  const { navigate, onTabChange } = useNativeNavigation();
  const [unavailable, setUnavailable] = useState('');
  const notify = (name: string) => setUnavailable(`${name} : écran non fourni.`);
  return (
    <MobileFrame mobileRef={mobileRef} previewLabel={tourOpen ? "Tooltips — Prochain, bientôt développé" : undefined}>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="logout-only" title="VIREMENTS" onLogout={() => void navigate({ to: "/maquettes/jauge" })} />
        <div className="flex flex-col gap-6 px-4 pt-4 pb-6">
            <div className="grid grid-cols-3 gap-3" role="group" aria-label="Types de virements">
              <TransferMenuTile icon={<AppIcon name="arrows-left-right" size={32} />} onClick={() => void navigate({ to: "/maquettes/compte" })}>Virements</TransferMenuTile>
              <div ref={targetRef}><TransferMenuTile icon={<AppIcon name="wero" size={64} className="shrink-0" />} onClick={() => notify('Paiement mobile')}>Paiement mobile</TransferMenuTile></div>
              <TransferMenuTile icon={<AvenirIcon name="international" />} onClick={() => notify('Virement International')}>Virement International</TransferMenuTile>
              <TransferMenuTile icon={<AvenirIcon name="pel" />} onClick={() => notify('Virement PEL')}>Virement PEL</TransferMenuTile>
            </div>
          <section aria-label="Suivi et bénéficiaires" className="flex flex-col gap-4">
            <LibappTitle title="Suivi et bénéficiaires" size="H2" />
                <div className="grid grid-cols-3 gap-3">
                <TransferMenuTile icon={<AvenirIcon name="transfer-tracking" />} onClick={() => notify('Suivi virements')}>Suivi virements</TransferMenuTile>
                <TransferMenuTile icon={<AppIcon name="user" size={32} />} onClick={() => notify("Gestion bénéficiaires")}>Gestion bénéficiaires</TransferMenuTile>
              </div>
            </section>
          <section aria-label="Gestion des plafonds" className="flex flex-col gap-4">
            <LibappTitle title="Gestion des plafonds" size="H2" />
                <div className="grid grid-cols-3 gap-3">
                <TransferMenuTile icon={<AvenirIcon name="transfer-limit" />} onClick={() => notify('Plafond virements')}>Plafond virements</TransferMenuTile>
                <TransferMenuTile icon={<AvenirIcon name="transfer-limit" />} onClick={() => notify('Plafond Wero')}>Plafond Wero</TransferMenuTile>
              </div>
            </section>
        </div>
      </div>
      <TooltipsSpotlight className={spotlightClass} open={ready} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Wero dans virements" step={2} totalSteps={2} position="Top" ctaLabel="Fermer" onNext={() => close(() => { void navigate({ to: "/maquettes/virements", search: {}, replace: true, resetScroll: false }); })} onClose={() => close(() => { void navigate({ to: "/maquettes/virements", search: {}, replace: true, resetScroll: false }); })} />
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar activeTab="virements" onTabChange={onTabChange} /></div>
      <LibappToaster open={Boolean(unavailable)} message={unavailable} onClose={() => setUnavailable('')} />
    </MobileFrame>
  );
}