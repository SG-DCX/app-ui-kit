import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { ConnectionScreen } from "@/components/screens/ConnectionScreen";
import { useNativeNavigation } from "@/components/screens/native-navigation";

const TITLE = "Maquette — Connexion | App-UI-kit";
const DESCRIPTION = "Connexion de démonstration au parcours natif avec saisie de l’identifiant.";
export const Route = createFileRoute("/maquettes/connexion")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { navigate } = useNativeNavigation();
  return (
    <>
    <div className="connection-inspector-entry"><Link to="/maquettes/connexion-inspecteur">Ouvrir la simulation Inspecteur dev →</Link></div>
    <MobileFrame previewLabel="Ecran à venir - pas encore dev">
      <ConnectionScreen onSuccess={() => void navigate({ to: "/maquettes/accueil" })} />
    </MobileFrame>
    </>
  );
}
