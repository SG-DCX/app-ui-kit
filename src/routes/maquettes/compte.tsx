import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, StatusFrame, Switch } from "@/components/screens/Gaps";
import { AvenirIcon } from "@/components/icons/AvenirIcon";
import { Tag } from "@/components/ui/Tag";
import { getCardIllustration } from "@/assets/cards/catalog";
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
  const pastille = (tone: "in" | "car") => (
    <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full text-[var(--color-text-inverse)]" style={{ background: tone === "in" ? "var(--color-bg-status-success)" : "var(--primitive-color-blue-700)" }}>
      <AppIcon name={tone === "in" ? "euro-circle" : "car"} size={24} />
    </span>
  );
  const date = (d: string) => <p className="mt-2 text-[14px]" style={s}>{d}</p>;
  const bare = "max-w-none! rounded-none! bg-transparent! shadow-none!";
  return (
    <MobileFrame mobileRef={mobileRef} previewLabel={tourOpen ? 'Tooltips — Prochain, bientôt développé' : undefined}>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Compte bancaire" onBack={() => navigate({ to: "/maquettes/accueil" })} />
        <div className="pt-4">
          <StatusFrame status="next" name="Tabs à trait rouge" layout="outline">
            <LibappTabs color="black" tabs={[{ id: "indicatif", label: "Solde indicatif" }, { id: "avenir", label: "À venir" }]} activeTab={tab} onTabChange={setTab} />
          </StatusFrame>
          <div className="px-4">
            <p className="mt-6 flex items-center justify-center gap-3 text-[32px] leading-tight font-bold" style={{ color: "var(--color-text-status-success)", fontFamily: "var(--font-heading)" }}>578,76&nbsp;€ <AppIcon name="info" size={16} className="text-[var(--color-icon-primary)]" /></p>
            <p className="mt-2 text-center text-[14px]" style={s}>Autorisation de découvert&nbsp;: <u>500,00&nbsp;€</u></p>
            <div className="mt-6 grid grid-cols-4 justify-items-center pb-4">
              <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" size={32} />} />
              <LibappQuickaccess label="Relevés" icon={<AppIcon name="file-euro-text" size={32} />} />
              <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" size={32} />} />
              <div ref={targetRef} className="flex" data-tour-target="prelevements"><LibappQuickaccess label="Prélèv." icon={<AvenirIcon name="direct-debit" />} onClick={() => { if (tourOpen) dismissTour(); }} /></div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 pt-4">
          <div className="[&_label]:font-[family-name:var(--font-heading)] [&_label]:text-[16px] [&_label]:font-semibold">
            <Switch label={"Pointer mes opérations\u00a0:"} checked={pointer} onChange={setPointer} />
          </div>
          <Missing name="pastilles de catégorie" layout="outline" className="mt-4 flex flex-col gap-2 pb-2">
            {date("04/08/2026")}
            <div className="overflow-hidden rounded-[var(--tile-radius)] bg-[var(--color-bg-surface)] shadow-[var(--tile-shadow)]">
              <LibappTile className={bare} type="CompteDetail" title="VIR INST RE 671670720367 DE: DOMAS BERTRAND DATE: 04/08/2026 16:33" amount={"400,00\u00a0€"} amountTone="positive" leadingIcon={pastille("in")} />
              <div className="flex items-center gap-3 border-t border-[var(--color-border-tertiary)] p-[var(--tile-padding)]">
                <img src={getCardIllustration("Visa").url} alt="" width={40} height={25} className="h-[25px] w-10 shrink-0 rounded-[2px] object-cover" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-[14px]">
                  <span className="font-[family-name:var(--font-heading)] font-medium text-[var(--color-text-primary)]">CB Visa</span>
                  <span className="flex flex-wrap items-center gap-2" style={s}>N° **** 0717 <Tag label="Débit différé" variant="neutral" /></span>
                </div>
                <span className="shrink-0 whitespace-nowrap font-[family-name:var(--font-heading)] text-[14px] text-[var(--color-text-primary)]">- 690,01&nbsp;€</span>
              </div>
            </div>
            {date("21/07/2026")}
            <LibappTile type="CompteDetail" title="COTISATION JAZZ PERSONNEL SG" amount={"- 3,68\u00a0€"} leadingIcon={pastille("car")} />
            {date("10/07/2026")}
            <LibappTile type="CompteDetail" title="VIR INST RE 669170587930 WERO DE: M FLORIAN BERNARD DATE: 10/07/2026 09:12" amount={"20,00\u00a0€"} amountTone="positive" leadingIcon={pastille("in")} />
          </Missing>
        </div>
      </div>
      <TooltipsSpotlight className={spotlightClass} open={ready} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Retrouvez vos prélèvements ici" position="Top" ctaLabel="Fermer" onNext={dismissTour} onClose={dismissTour} />
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="accueil" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}
