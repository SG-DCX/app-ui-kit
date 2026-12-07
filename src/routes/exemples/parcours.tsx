import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappInput } from "@/components/ui/LibappInput";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/exemples/parcours")({
  head: () => ({ meta: [{ title: "Exemple — Simulateur de financement | App-UI-kit" }, { name: "description", content: "Parcours multi-étapes assemblé avec le kit LibApp." }] }),
  component: Parcours,
});

const STEPS = ["Projet", "Financement", "Profil", "Charges"];

function Parcours() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [montant, setMontant] = useState("");
  const [duree, setDuree] = useState("");
  const [revenus, setRevenus] = useState("");
  const [charges, setCharges] = useState("");
  const [accord, setAccord] = useState(false);
  const [nav, setNav] = useState<TabId>("accueil");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Simulateur de financement" onBack={() => (step > 1 ? setStep(step - 1) : navigate({ to: "/" }))} />
        <div className="px-4 pt-4">
          <LibappProgressStep totalSteps={4} currentStep={step} currentStepProgress={100} stepTitle={`${step} ${STEPS[step - 1]}`} />
          <p className="mt-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>* Champs obligatoires</p>
          <div className="mt-4 flex flex-col gap-4">
            {step === 1 && (
              <>
                <LibappInput label="Montant du projet *" inputStyle="Inputs price" currency="€" showCurrency value={montant} onChange={setMontant} placeholder="0" />
                <LibappMessageInfo status="info" message="Indiquez le coût total de votre projet, frais inclus." />
              </>
            )}
            {step === 2 && <LibappInput label="Durée souhaitée (mois) *" inputStyle="Quantity" value={duree} onChange={setDuree} placeholder="120" />}
            {step === 3 && <LibappInput label="Revenus nets mensuels *" inputStyle="Inputs price" currency="€" showCurrency value={revenus} onChange={setRevenus} placeholder="0" />}
            {step === 4 && (
              <>
                <LibappInput label="Charges mensuelles *" inputStyle="Inputs price" currency="€" showCurrency value={charges} onChange={setCharges} placeholder="0" />
                <LibappCheckbox label="J'accepte que mes données soient utilisées pour cette simulation" checked={accord} onChange={setAccord} />
              </>
            )}
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[240px] flex-col items-center gap-3">
          <LibappButton variant="primary" size="lg" className="w-full" onClick={() => (step < 4 ? setStep(step + 1) : navigate({ to: "/" }))}>
            {step < 4 ? "Continuer" : "Voir ma simulation"}
          </LibappButton>
          {step > 1 && (
            <LibappButton variant="secondary" size="md" className="w-full" onClick={() => setStep(step - 1)}>Retour</LibappButton>
          )}
          <LibappButton variant="tertiary" size="xs" icon={<LogOut />} onClick={() => navigate({ to: "/" })}>Abandonner ma simulation</LibappButton>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2">
        <LibappTabbar variant="simulator" activeTab={nav} onTabChange={setNav} />
      </div>
    </MobileFrame>
  );
}
