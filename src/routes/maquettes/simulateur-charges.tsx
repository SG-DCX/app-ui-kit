import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Clock } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { RadioGroup } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappButton } from "@/components/ui/LibappButton";
import { Tag } from "@/components/ui/Tag";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/simulateur-charges")({
  head: () => ({ meta: [{ title: "Maquette — Simulateur charges | App-UI-kit" }, { name: "description", content: "Simulateur, charges du co-emprunteur." }, { property: "og:title", content: "Maquette — Simulateur charges | App-UI-kit" }, { property: "og:description", content: "Simulateur, charges du co-emprunteur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const [v, setV] = useState<Record<string, string>>({});
  const set = (k: string) => (x: string) => setV({ ...v, [k]: x });
  const [nav, setNav] = useState<TabId>("autres");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Simulateur de financement" onBack={() => navigate({ to: "/maquettes/simulateur-projet" })} onMore={() => {}} />
        <div className="px-4 pt-4"><LibappProgressStep totalSteps={5} currentStep={5} currentStepProgress={60} stepTitle="6 Charges" /></div>
        <div className="mt-4 flex flex-col gap-4 px-4">
          <div><Tag label="ETAPE 2/2 : PRÉNOM NOM" /></div>
          <LibappTitle title="Charges du co-emprunteur" size="H1" />
          <p className="text-[12px]" style={{ color: "var(--color-text-secondary)" }}>Tous les champs sont obligatoires</p>
          <LibappTitle title="Situation et charges du logement" size="H2" />
          <RadioGroup inline={false} label="Situation dans le logement actuel" options={["Propriétaire", "Locataire", "Hébergé"]} value={v["sit"] ?? ""} onChange={set("sit")} />
          <RadioGroup label="Au cours des deux dernières années, le co-emprunteur a-t-il été propriétaire de sa résidence principale ?" options={["Oui", "Non"]} value={v["prop"] ?? ""} onChange={set("prop")} />
          <LibappTitle title="Crédits et leasings" size="H2" />
          <RadioGroup label="Le co-emprunteur a-t-il un crédit ou leasing en cours, y compris chez SG ? *" options={["Oui", "Non"]} value={v["cred"] ?? ""} onChange={set("cred")} />
          <LibappMessageInfo message="Indiquez les crédits du co-emprunteur, à l'exclusion des crédits contractés avec l'emprunteur." />
        </div>
        <div className="mx-auto mt-8 flex max-w-[248px] flex-col items-center gap-3">
          <LibappButton variant="primary" size="lg" onClick={() => navigate({ to: "/maquettes/proposition" })}>Continuer</LibappButton>
          <LibappButton variant="secondary" size="lg" onClick={() => navigate({ to: "/maquettes/simulateur-projet" })}>Retour</LibappButton>
          <LibappButton variant="tertiary" icon={<Clock size={16} />}>Terminer plus tard</LibappButton>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="simulator" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
