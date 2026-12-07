import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, FileStack, PieChart, TrendingUp, Send } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappCarousseldot } from "@/components/ui/LibappCarousseldot";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/exemples/accueil")({
  head: () => ({ meta: [{ title: "Exemple — Accueil connecté | App-UI-kit" }, { name: "description", content: "Écran d'accueil assemblé avec le kit LibApp." }] }),
  component: Accueil,
});

function Accueil() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("Comptes");
  const [slide, setSlide] = useState(0);
  const [nav, setNav] = useState<TabId>("accueil");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="home-tabs" tabs={["Comptes", "Emprunter", "Epargner", "Assurer"]} activeTab={tab} onTabChange={setTab} />
        <div className="-mt-4 px-4">
          <div className="rounded-2xl p-4 shadow-md" style={{ background: "var(--color-bg-surface)" }}>
            <LibappTile type="CompteDetail" title="Compte courant" subtitle="N° •••• 4521" amount="2 458,32 €" onClick={() => navigate({ to: "/exemples/compte" })} />
          </div>
          <div className="mt-3 flex justify-center">
            <LibappCarousseldot totalItems={3} activeIndex={slide} onSelect={setSlide} />
          </div>
        </div>
        <div className="mt-4 px-4">
          <LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" />
        </div>
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="Mes comptes courants" size="H2" />
          <LibappTile type="CompteDetail" title="Compte courant" subtitle="M. Martin" amount="2 458,32 €" onClick={() => navigate({ to: "/exemples/compte" })} />
          <LibappTile type="CompteDetail" title="Compte joint" subtitle="M. et Mme Martin" amount="815,10 €" />
        </div>
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="Mon épargne" size="H2" />
          <LibappTile type="CompteDetail" title="Livret A" subtitle="Taux 2,40 %" amount="12 300,00 €" />
          <LibappTile type="CompteDetail" title="LDDS" subtitle="Taux 2,40 %" amount="4 120,55 €" />
        </div>
        <div className="mt-6 px-4">
          <LibappTitle title="Raccourcis" size="H2" />
          <div className="mt-3 flex justify-between">
            <LibappQuickaccess label="RIB" icon={<FileText />} />
            <LibappQuickaccess label="Relevés" icon={<FileStack />} />
            <LibappQuickaccess label="Budget" icon={<PieChart />} />
            <LibappQuickaccess label="Bourse" icon={<TrendingUp />} />
            <LibappQuickaccess label="WERO" icon={<Send />} />
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2">
        <LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} />
      </div>
    </MobileFrame>
  );
}
