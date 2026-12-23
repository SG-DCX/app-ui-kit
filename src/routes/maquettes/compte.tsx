import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Switch } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTabs } from "@/components/ui/LibappTabs";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { useNativeNavigation } from "@/components/screens/native-navigation";
import { debitTourSearch, useWeroTour } from "@/components/screens/use-wero-tour";
import { TooltipsSpotlight } from "@/components/ui/TooltipsSpotlight";

export const Route = createFileRoute("/maquettes/compte")({
  validateSearch: debitTourSearch,
  head: () => ({ meta: [{ title: "Maquette — Compte bancaire | App-UI-kit" }, { name: "description", content: "Détail d'un compte avec opérations." }, { property: "og:title", content: "Maquette — Compte bancaire | App-UI-kit" }, { property: "og:description", content: "Détail du compte bancaire avec historique et pointage des opérations." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { guide } = Route.useSearch();
  const tourOpen = guide === 'prelevements';
  const { mobileRef, targetRef, ready, close, spotlightClass } = useWeroTour(tourOpen);
  const { navigate, onTabChange } = useNativeNavigation();
  const dismissTour = () => close(() => { void navigate({ to: '/maquettes/compte', search: {}, replace: true, resetScroll: false }); });
  const [tab, setTab] = useState("indicatif");
  const [pointer, setPointer] = useState(false);
  const s = { color: "var(--color-text-secondary)" };
  const ops: [string, string, string][] = [["Cotisation Annuelle", "Visa Premier x3845", "- 46,65 €"], ["0000001 Vir Instantané", "Emis Wero pour : Laurent Dubois", "- 13,00 €"]];
  return (
    <MobileFrame mobileRef={mobileRef} previewLabel={tourOpen ? 'Tooltips — Prochain, bientôt développé' : undefined}>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Compte bancaire" onBack={() => navigate({ to: "/maquettes/accueil" })} />
        <div className="pt-2" style={{ background: "var(--color-bg-surface)" }}>
          <LibappTabs color="black" tabs={[{ id: "indicatif", label: "Solde indicatif" }, { id: "avenir", label: "A venir" }]} activeTab={tab} onTabChange={setTab} />
          <div className="px-4">
          <p className="mt-4 flex items-center justify-center gap-1 text-[28px] font-bold" style={{ color: "var(--color-text-status-success)", fontFamily: "var(--font-heading)" }}>578,76 € <AppIcon name="info" size={16} /></p>
          <p className="text-center text-[12px]" style={s}>Autorisation de découvert : <u>500,00 €</u></p>
          <div className="mt-4 flex justify-between pb-4">
            <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" size={32} />} />
            <LibappQuickaccess label="Relevés" icon={<AppIcon name="file-euro-text" size={32} />} />
            <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" size={32} />} />
            <div ref={targetRef} className="flex" data-tour-target="prelevements"><LibappQuickaccess label="Prélèv." icon={<AppIcon name="payment-schedule" size={32} />} onClick={() => { if (tourOpen) dismissTour(); }} /></div>
          </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 pt-4">
          <Switch label="Pointer mes opérations" checked={pointer} onChange={setPointer} />
          <p className="mt-2 text-[14px] font-bold">Aujourd'hui</p>
          {ops.map(([t, st, a]) => <LibappTile key={t} type="CompteDetail" title={t} subtitle={st} amount={a} />)}
          <p className="mt-2 text-[14px] font-bold">06 février 2026</p>
          <LibappTile type="CompteDetail" title="Cotisation Annuelle" subtitle="Visa Premier x3845" amount="- 46,65 €" />
          <p className="mt-2 text-[14px] font-bold">07 février 2026</p>
          <LibappTile type="CompteDetail" title="Cotisation Annuelle" subtitle="Visa Premier x3845" amount="- 46,65 €" />
        </div>
      </div>
      <TooltipsSpotlight className={spotlightClass} open={ready} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez vos prélèvements ici" position="Top" ctaLabel="Fermer" onNext={dismissTour} onClose={dismissTour} />
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="accueil" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}
