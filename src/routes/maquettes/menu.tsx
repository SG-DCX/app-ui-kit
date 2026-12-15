import { createFileRoute } from "@tanstack/react-router";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, Card } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappGroupTile } from "@/components/ui/LibappGroupTile";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { useNativeNavigation } from "@/components/screens/native-navigation";

export const Route = createFileRoute("/maquettes/menu")({
  head: () => ({ meta: [{ title: "Maquette — Menu | App-UI-kit" }, { name: "description", content: "Menu du client." }, { property: "og:title", content: "Maquette — Menu | App-UI-kit" }, { property: "og:description", content: "Menu du client avec liens et tuiles LibApp." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

const ITEMS = [
  ["file", "Documents", "RIB • Relevés • Documents à signer"],
  ["shield", "Connexion & Sécurité", "Pass sécurité • Code secret • Biométrie"],
  ["settings", "Paramètres", "Notifications • Jauge • Accueil"],
  ["euro-circle", "Produits & Services", "Jeune • Voyage • Retraite • Famille"],
] as const;

function Page() {
  const { navigate, onTabChange } = useNativeNavigation();
  const t = { color: "var(--color-text-primary)" }, s = { color: "var(--color-text-secondary)" };
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="logout-only" title="Menu" onLogout={() => void navigate({ to: "/maquettes/jauge" })} />
        <div className="mt-4 flex flex-col gap-4 px-4">
          <Missing name="Carte profil (avatar + dernière connexion)">
            <Card>
              <button type="button" className="flex w-full items-center gap-3 text-left">
                <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--color-bg-default)" }}><AppIcon name="user" /></span>
                <span className="flex-1"><b style={t}>Camille Rosaline</b><br /><span className="text-[13px]" style={s}>Coordonnées • Identité • Résidence</span></span><AppIcon name="chevron-down" size={16} className="-rotate-90" />
              </button>
              <p className="mt-3 border-t pt-2 text-[12px]" style={{ ...s, borderColor: "var(--primitive-color-grey-300)" }}>Dernière connexion : <u>12/10/2026 à 16h56</u></p>
            </Card>
          </Missing>
          <LibappGroupTile
            aria-label="Menu"
            items={ITEMS.map(([icon, title, sub]) => ({ title, subtitle: sub, visual: <AppIcon name={icon} />, onClick: () => { if (icon === "shield") void navigate({ to: "/maquettes/code-secret" }); } }))}
          />
          <LibappButtonLink statusIcon="Right" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />} label="Informations légales" />
          <p className="text-center text-[12px]" style={s}>V.5.18.4 (51841742)</p>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="menu" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}
