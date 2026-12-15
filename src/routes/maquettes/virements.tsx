import { createFileRoute } from "@tanstack/react-router";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { useNativeNavigation } from "@/components/screens/native-navigation";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappGroupTile } from "@/components/ui/LibappGroupTile";
import { LibappTabbar } from "@/components/ui/LibappTabbar";

const TITLE = "Maquette — Virements | App-UI-kit";
const DESCRIPTION = "Accès aux maquettes de bénéficiaire et de compte depuis les virements.";
export const Route = createFileRoute("/maquettes/virements")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});
function Page() {
  const { navigate, onTabChange } = useNativeNavigation();
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader title="Virements" onBack={() => void navigate({ to: "/maquettes/accueil" })} />
        <div className="flex flex-col gap-4 px-4 pt-4">
          <LibappTitle title="Mes virements" size="H2" />
          <LibappGroupTile aria-label="Actions de virement" items={[
            { title: "Ajouter un bénéficiaire", visual: <AppIcon name="user" size={32} />, onClick: () => void navigate({ to: "/maquettes/beneficiaire" }) },
            { title: "Consulter mon compte", visual: <AppIcon name="euro-circle" size={32} />, onClick: () => void navigate({ to: "/maquettes/compte" }) },
          ]} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar activeTab="virements" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}