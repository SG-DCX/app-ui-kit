import { createFileRoute } from "@tanstack/react-router";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { SecretcodeDemo } from "@/components/screens/SecretcodeDemo";
import { useNativeNavigation } from "@/components/screens/native-navigation";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappHomeIndicator } from "@/components/ui/LibappHomeIndicator";

const TITLE = "Maquette — Connexion | App-UI-kit";
const DESCRIPTION = "Connexion de démonstration au parcours natif avec saisie du code secret.";
export const Route = createFileRoute("/maquettes/connexion")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { navigate } = useNativeNavigation();
  return (
    <MobileFrame>
      <LibappHeader title="Connexion" onBack={() => void navigate({ to: "/maquettes/jauge" })} />
      <div className="flex flex-1 flex-col items-center gap-6 px-4 py-8 text-center">
        <LibappTitle title="Saisissez votre code secret" size="H1" />
        <SecretcodeDemo onSuccess={() => void navigate({ to: "/maquettes/accueil" })} />
        <p className="text-[14px] text-[var(--color-text-secondary)]">Code de démonstration : 123456</p>
      </div>
      <LibappHomeIndicator />
    </MobileFrame>
  );
}