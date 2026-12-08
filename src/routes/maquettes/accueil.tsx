import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, FileStack, PieChart, TrendingUp, Leaf, Users, ArrowDown, QrCode, ArrowUp } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/accueil")({
  head: () => ({ meta: [{ title: "Maquette — Accueil Wero | App-UI-kit" }, { name: "description", content: "Accueil connecté avec accès rapides et Wero." }] }),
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
            cards={[{ label: "CB XXXX", number: "N° ****9843", amount: "- xxx,xx €", tag: "Débit différé" }]} />
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Epargne" title="Mon épargne" onDotsClick={() => {}} account={{ label: "Livret A", number: "N° ****6145", amount: "xxx,xx €" }} />
        </div>
        <div className="mt-6 px-4">
          <LibappTitle title="Mes raccourcis" size="H2" />
          <div className="mt-3 grid grid-cols-4 gap-y-4">
            <LibappQuickaccess label="RIB" icon={<FileText />} />
            <LibappQuickaccess label="Relevés" icon={<FileStack />} />
            <LibappQuickaccess label="Budget" icon={<PieChart />} />
            <LibappQuickaccess label="Bourse" icon={<TrendingUp />} />
            <LibappQuickaccess label="Carbo" icon={<Leaf />} />
            <LibappQuickaccess label="Banxup" icon={<Users />} />
          </div>
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Wero" title="Paiement mobile" onDotsClick={() => {}}
            service={{ label: "Accéder au service", visual: <span className="rounded px-1 text-[11px] font-bold" style={{ background: "var(--primitive-color-yellow-800)" }}>wero</span>, onClick: () => {} }}
            actions={[{ label: "Demander", icon: <ArrowDown /> }, { label: "QR code", icon: <QrCode /> }, { label: "Envoyer", icon: <ArrowUp />, primary: true }]} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
