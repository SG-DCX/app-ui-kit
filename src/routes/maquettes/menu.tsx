import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, FileText, Shield, Settings, Euro, ChevronRight } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, Card } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappChevronButton } from "@/components/ui/LibappChevronButton";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/menu")({
  head: () => ({ meta: [{ title: "Maquette — Menu | App-UI-kit" }, { name: "description", content: "Menu du client." }] }),
  component: Page,
});

const ITEMS = [
  [FileText, "Documents", "RIB • Relevés • Documents à signer"],
  [Shield, "Connexion & Sécurité", "Pass sécurité • Code secret • Biométrie"],
  [Settings, "Paramètres", "Notifications • Jauge • Accueil"],
  [Euro, "Produits & Services", "Jeune • Voyage • Retraite • Famille"],
] as const;

function Page() {
  const [nav, setNav] = useState<TabId>("menu");
  const t = { color: "var(--color-text-primary)" }, s = { color: "var(--color-text-secondary)" };
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="logout-only" title="Menu" />
        <div className="mt-4 flex flex-col gap-4 px-4">
          <Missing name="Carte profil (avatar + dernière connexion)">
            <Card>
              <button type="button" className="flex w-full items-center gap-3 text-left">
                <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--color-bg-default)" }}><User /></span>
                <span className="flex-1"><b style={t}>Camille Rosaline</b><br /><span className="text-[13px]" style={s}>Coordonnées • Identité • Résidence</span></span><ChevronRight size={18} />
              </button>
              <p className="mt-3 border-t pt-2 text-[12px]" style={{ ...s, borderColor: "var(--primitive-color-grey-300)" }}>Dernière connexion : <u>12/10/2026 à 16h56</u></p>
            </Card>
          </Missing>
          <Missing name="Liste de menu (icône + titre + sous-titre)">
            <Card className="flex flex-col gap-1 p-2">
              {ITEMS.map(([Icon, title, sub]) => (
                <button key={title} type="button" className="flex items-center gap-3 rounded p-2 text-left">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border" style={{ borderColor: "var(--primitive-color-grey-300)" }}><Icon size={18} /></span>
                  <span className="flex-1"><b className="text-[14px]" style={t}>{title}</b><br /><span className="text-[12px]" style={s}>{sub}</span></span><ChevronRight size={18} />
                </button>
              ))}
            </Card>
          </Missing>
          <LibappChevronButton label="Informations légales" />
          <p className="text-center text-[12px]" style={s}>V.5.18.4 (51841742)</p>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
