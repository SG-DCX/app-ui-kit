import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, FileStack, PieChart, TrendingUp, Leaf, Users, ArrowDown, QrCode, ArrowUp, ChevronRight } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, Card, AccountWidget } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";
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
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="Mes comptes courants" size="H2" onDotsClick={() => {}} />
          <Missing name="Libapp Widget (compte + cartes)">
            <AccountWidget title="Nom du compte" number="N° ****5643" amount="xxx,xx €" cards={[{ title: "CB XXXX", number: "N° ****9843", amount: "- xxx,xx €", tag: "Débit différé" }]} />
          </Missing>
        </div>
        <div className="mt-6 flex flex-col gap-2 px-4">
          <LibappTitle title="Mon épargne" size="H2" onDotsClick={() => {}} />
          <LibappTile type="CompteDetail" title="Livret A" subtitle="N° ****6145" amount="xxx,xx €" />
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
          <LibappTitle title="Paiement mobile" size="H2" onDotsClick={() => {}} />
          <div className="mt-3">
            <Missing name="Carte service Wero">
              <Card>
                <button type="button" className="flex w-full items-center justify-between font-bold" style={{ color: "var(--color-text-primary)" }}>
                  <span className="flex items-center gap-3"><span className="rounded px-2 py-1 text-[12px]" style={{ background: "var(--primitive-color-orange-800)" }}>wero</span>Accéder au service</span>
                  <ChevronRight size={18} />
                </button>
                <div className="mt-4 flex justify-around text-[13px]">
                  {[["Demander", <ArrowDown key="a" />, "Secondary"], ["QR code", <QrCode key="b" />, "Secondary"], ["Envoyer", <ArrowUp key="c" />, "Primary"]].map(([l, i, s]) => (
                    <div key={l as string} className="flex flex-col items-center gap-1"><LibappButtonIcon icon={i} variantStyle={s as "Primary"} aria-label={l as string} />{l}</div>
                  ))}
                </div>
              </Card>
            </Missing>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
