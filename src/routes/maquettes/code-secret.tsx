import { createFileRoute } from "@tanstack/react-router";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing } from "@/components/screens/Gaps";
import { SecretcodeDemo } from "@/components/screens/SecretcodeDemo";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { useNativeNavigation } from "@/components/screens/native-navigation";

const TITLE = "Maquette — Changement code secret | App-UI-kit";
const DESC = "Saisie du code secret avec remplissage animé, effacement chiffre par chiffre et états d'erreur.";

export const Route = createFileRoute("/maquettes/code-secret")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { navigate, onTabChange } = useNativeNavigation();
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Changement code secret" onBack={() => navigate({ to: "/maquettes/menu" })} />
        <div className="px-4 pt-4"><LibappProgressStep totalSteps={3} currentStep={1} currentStepProgress={50} stepTitle="Code actuel" /></div>
        <div className="flex flex-col items-center gap-6 px-4 pt-8 text-center">
          <LibappTitle title="Quel est votre code secret actuel ?" size="H1" />
          <SecretcodeDemo wrongMessage="Le code secret saisi est incorrect. Il vous reste 2 tentatives." />
          <Missing name="Lien « Activer le clavier sonore »"><p className="m-0 p-2 underline">Activer le clavier sonore</p></Missing>
          <p className="m-0 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>Code de démonstration : 123456</p>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar activeTab="menu" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}
