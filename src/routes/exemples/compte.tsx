import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, FileStack, PieChart, Repeat, ShoppingCart, Home, Briefcase, Clock } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTabs } from "@/components/ui/LibappTabs";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/exemples/compte")({
  head: () => ({ meta: [{ title: "Exemple — Détail d'un compte | App-UI-kit" }, { name: "description", content: "Écran de détail de compte assemblé avec le kit LibApp." }] }),
  component: Compte,
});

function Compte() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("indicatif");
  const [nav, setNav] = useState<TabId>("accueil");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Compte bancaire" onBack={() => navigate({ to: "/exemples/accueil" })} />
        <div className="px-4 pt-4" style={{ background: "var(--color-bg-surface)" }}>
          <LibappTabs type="Détails de compte" color="black" activeTab={tab} onTabChange={setTab} />
          <p className="py-4 text-center text-3xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            {tab === "indicatif" ? "2 458,32 €" : "2 102,87 €"}
          </p>
          <div className="flex justify-around pb-4">
            <LibappQuickaccess size={48} label="RIB" icon={<FileText />} />
            <LibappQuickaccess size={48} label="Relevés" icon={<FileStack />} />
            <LibappQuickaccess size={48} label="Budget" icon={<PieChart />} />
            <LibappQuickaccess size={48} label="Prélèv." icon={<Repeat />} />
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="À venir" size="H2" />
          <LibappTile type="CompteDetail Disabled" title="Prélèvement EDF" subtitle="Le 12 déc." amount="-85,45 €" leadingIcon={<Clock />} />
          <LibappTile type="CompteDetail Disabled" title="Loyer" subtitle="Le 15 déc." amount="-270,00 €" leadingIcon={<Home />} />
        </div>
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="Opérations comptabilisées" size="H2" />
          <LibappTile type="CompteDetail" title="Carrefour Market" subtitle="Carte — 6 déc." amount="-42,18 €" leadingIcon={<ShoppingCart />} />
          <LibappTile type="CompteDetail" title="Salaire Décembre" subtitle="Virement — 5 déc." amount="+2 150,00 €" leadingIcon={<Briefcase />} />
          <LibappTile type="CompteDetail" title="Monoprix" subtitle="Carte — 4 déc." amount="-18,90 €" leadingIcon={<ShoppingCart />} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2">
        <LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} />
      </div>
    </MobileFrame>
  );
}
