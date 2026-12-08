import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/accueil")({
  head: () => ({ meta: [{ title: "Maquette — Accueil Wero | App-UI-kit" }, { name: "description", content: "Accueil connecté avec accès rapides et Wero." }, { property: "og:title", content: "Maquette — Accueil Wero | App-UI-kit" }, { property: "og:description", content: "Accueil connecté avec cartes bancaires officielles, accès rapides et Wero." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [tab, setTab] = useState("Comptes");
  const [nav, setNav] = useState<TabId>("accueil");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="home-tabs" activeTab={tab} onTabChange={setTab} />
        <div className="mt-4 px-4"><LibappReviveHome title="Crédit : opération de 100 €" description="Compte Adrien" date="3 octobre 2025" showDate /></div>
        <div className="mt-4"><LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" className="max-w-none! rounded-none!" /></div>
        <div className="mt-6 px-4">
          <LibappWidget type="Compte" title="Mes comptes courants" onDotsClick={() => {}}
            account={{ label: "Nom du compte", number: "N° ****5643", amount: "xxx,xx €" }}
            cards={[{ label: "CB Visa Premier", cardType: "Visa Premier", number: "N° ****9843", amount: "- xxx,xx €", tag: "Débit différé" }]} />
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Epargne" title="Mon épargne" onDotsClick={() => {}} account={{ label: "Livret A", number: "N° ****6145", amount: "xxx,xx €" }} />
        </div>
        <div className="mt-6 px-4">
          <LibappTitle title="Mes raccourcis" size="H2" />
          <div className="mt-3 grid grid-cols-4 gap-y-4">
            <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" />} />
            <LibappQuickaccess label="Relevés" icon={<AppIcon name="file-euro-text" />} />
            <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" />} />
            <LibappQuickaccess label="Bourse" icon={<AppIcon name="coins-trend" />} />
            <LibappQuickaccess label="Carbo" icon={<AppIcon name="carbo" size={32} />} />
            <LibappQuickaccess label="Banxup" icon={<AppIcon name="banxup" size={34} />} />
          </div>
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Wero" title="Paiement mobile" onDotsClick={() => {}}
            service={{ label: "Accéder au service", visual: <span className="rounded px-1 text-[11px] font-bold" style={{ background: "var(--primitive-color-yellow-800)" }}>wero</span>, onClick: () => {} }}
            actions={[{ label: "Demander", icon: <AppIcon name="download" /> }, { label: "QR code", icon: <AppIcon name="qr-code" /> }, { label: "Envoyer", icon: <AppIcon name="send" />, primary: true }]} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
