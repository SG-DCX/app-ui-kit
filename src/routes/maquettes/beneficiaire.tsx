import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, Switch, Card, ToVerify } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappInput } from "@/components/ui/LibappInput";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { useNativeNavigation } from "@/components/screens/native-navigation";

export const Route = createFileRoute("/maquettes/beneficiaire")({
  head: () => ({ meta: [{ title: "Maquette — Ajout bénéficiaire | App-UI-kit" }, { name: "description", content: "Virement : ajout d'un bénéficiaire en 3 étapes." }, { property: "og:title", content: "Maquette — Ajout bénéficiaire | App-UI-kit" }, { property: "og:description", content: "Parcours de démonstration d'ajout d'un bénéficiaire en trois étapes." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Recap({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <Missing name="Bloc récapitulatif modifiable">
      <Card>
        <div className="flex items-center justify-between"><LibappTitle title={title} size="H2" /><button aria-label={`Modifier ${title}`}><AppIcon name="edit" size={16} /></button></div>
        {rows.map(([l, v]) => <p key={l} className="mt-3 text-[13px]"><span style={{ color: "var(--color-text-secondary)" }}>{l} : </span><b>{v}</b></p>)}
      </Card>
    </Missing>
  );
}

function Page() {
  const { navigate, onTabChange } = useNativeNavigation();
  const [step, setStep] = useState(1);
  const [nom, setNom] = useState("Test 1");
  const [lib, setLib] = useState("Test");
  const [devise, setDevise] = useState(false);
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Ajouter un bénéficiaire" onBack={() => (step > 1 ? setStep(step - 1) : navigate({ to: "/maquettes/virements" }))} />
        {step < 3 && <div className="px-4 pt-4"><LibappProgressStep totalSteps={3} currentStep={step + 1} currentStepProgress={100} showTitleStep={false} /></div>}
        <div className="mt-4 flex flex-col gap-4 px-4">
          {step === 1 && (<>
            <LibappTitle title="Informations personnelles" size="H2" />
            <LibappMessageInfo message="Les informations liées à votre bénéficiaire doivent être complètes et correctes pour que le virement soit effectué. Elles sont indiquées sur le document des coordonnées bancaires du bénéficiaire." />
            <ToVerify name="Input"><LibappInput label="Nom et Prénom ou raison sociale" value={nom} onChange={setNom} state="Valid" /></ToVerify>
            <ToVerify name="Input"><LibappInput label="Libellé personnalisé (facultatif)" value={lib} onChange={setLib} state="Valid" helperText="Sans libellé, seuls le nom et prénom du bénéficiaire apparaîtront" /></ToVerify>
            <LibappTitle title="Un virement prévu dans une autre devise que l'euro ?" size="H2" />
            <Switch label="Saisissez dès maintenant l'adresse de résidence de votre bénéficiaire" checked={devise} onChange={setDevise} />
          </>)}
          {step === 2 && (<>
            <Recap title="Informations personnelles" rows={[["Nom et Prénom ou raison sociale", nom], ["Libellé personnalisé", lib]]} />
            <Recap title="Coordonnées bancaires" rows={[["IBAN", "FR76 0000 0000 0000 0000 0000 000"], ["Pays de la banque du bénéficiaire", "FRANCE"], ["BIC/SWIFT", "GPBAFRPP"], ["Nom de la banque", "GROUPAMA BANQUE/ MONTREUIL"]]} />
          </>)}
          {step === 3 && (
            <Missing name="État de confirmation (succès)">
              <div className="flex flex-col items-center gap-2 py-8 text-center">
                <AppIcon name="check-circle" size={48} style={{ color: "var(--color-icon-status-success)" }} />
                <p className="text-[18px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>Bénéficiaire ajouté !</p>
                <p className="text-[13px]">{nom}</p><p className="text-[12px]" style={{ color: "var(--color-text-secondary)" }}>FR76 1837 0000 0175 0002 9371 409</p>
              </div>
            </Missing>
          )}
        </div>
        {step < 3 && (
          <div className="mx-auto mt-8 flex max-w-[248px] flex-col items-center gap-3">
            <LibappButton variant="primary" size="lg" onClick={() => setStep(step + 1)}>{step === 1 ? "Continuer" : "Ajouter bénéficiaire"}</LibappButton>
            <LibappButton variant="secondary" size="lg" onClick={() => navigate({ to: "/maquettes/virements" })}>Abandonner</LibappButton>
          </div>
        )}
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="simulator" activeTab="virements" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}
