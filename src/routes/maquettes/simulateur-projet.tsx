import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { RadioGroup, Select } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/simulateur-projet")({
  head: () => ({ meta: [{ title: "Maquette — Simulateur étape 1 | App-UI-kit" }, { name: "description", content: "Simulateur de financement, étape Projet." }, { property: "og:title", content: "Maquette — Simulateur étape 1 | App-UI-kit" }, { property: "og:description", content: "Simulateur de financement, étape Projet." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

const ON = ["Oui", "Non"];

function Page() {
  const navigate = useNavigate();
  const [v, setV] = useState<Record<string, string>>({ nature: "Acquisition sur plan avec promoteur (VEFA) d'une maison" });
  const set = (k: string) => (x: string) => setV({ ...v, [k]: x });
  const [nav, setNav] = useState<TabId>("autres");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Simulateur de financement" onBack={() => navigate({ to: "/maquettes" })} onMore={() => {}} />
        <div className="px-4 pt-4"><LibappProgressStep totalSteps={5} currentStep={1} currentStepProgress={50} stepTitle="1 Projet" /></div>
        <div className="mt-4 flex flex-col gap-4 px-4">
          <LibappTitle title="Votre projet immobilier" size="H1" />
          <p className="text-[12px]" style={{ color: "var(--color-text-secondary)" }}>* Champs obligatoires</p>
          <LibappTitle title="Quel est votre projet ?" size="H2" />
          <Select label="Nature du projet *" value={v["nature"] ?? ""} onChange={set("nature")} options={["Acquisition sur plan avec promoteur (VEFA) d'une maison", "Achat d'un bien ancien", "Construction"]} />
          <LibappTitle title="Où en êtes-vous ?" size="H2" />
          <RadioGroup label="Avez-vous fait une proposition d'achat ? *" options={ON} value={v["prop"] ?? ""} onChange={set("prop")} />
          <RadioGroup label="Avez-vous signé un compromis de vente ? *" options={ON} value={v["comp"] ?? ""} onChange={set("comp")} />
          <RadioGroup label="Souhaitez-vous l'accompagnement d'un conseiller pour votre simulation de financement ? *" options={ON} value={v["cons"] ?? ""} onChange={set("cons")} />
          <LibappTitle title="Caractéristiques du bien" size="H2" />
          <RadioGroup inline={false} label="Usage du bien *" options={["Résidence principale", "Résidence secondaire", "Investissement locatif"]} value={v["usage"] ?? ""} onChange={set("usage")} />
          <RadioGroup label="Le projet est-il éligible au Prêt Taux Zéro ? *" options={["Oui", "Non", "Je ne sais pas"]} value={v["ptz"] ?? ""} onChange={set("ptz")} />
          <Select label="Diagnostic de Performance Énergétique (DPE) *" placeholder="Choisissez une note DPE" value={v["dpe"] ?? ""} onChange={set("dpe")} options={["A", "B", "C", "D", "E", "F", "G"]} />
          <RadioGroup label="Localisation du bien *" options={["France", "Autre pays"]} value={v["loc"] ?? ""} onChange={set("loc")} />
        </div>
        <div className="mx-auto mt-8 flex max-w-[248px] flex-col items-center gap-3">
          <LibappButton variant="primary" size="lg" onClick={() => navigate({ to: "/maquettes/simulateur-charges" })}>Continuer</LibappButton>
          <LibappButton variant="secondary" size="lg">Retour</LibappButton>
          <LibappButton variant="tertiary" icon={<AppIcon name="logout" size={16} />}>Abandonner ma simulation</LibappButton>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="simulator" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
