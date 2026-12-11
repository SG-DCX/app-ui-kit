import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { LibappGauge } from "@/components/ui/LibappGauge";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";

export const Route = createFileRoute("/maquettes/jauge")({
  head: () => ({ meta: [{ title: "Maquette — Jauge | App-UI-kit" }, { name: "description", content: "Écran pré-connexion avec jauge et panneau de questions." }, { property: "og:title", content: "Maquette — Jauge | App-UI-kit" }, { property: "og:description", content: "Accueil avant connexion avec jauge et assistance dans un panneau bas." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [show, setShow] = useState(false);
  const [legal, setLegal] = useState(false);
  const [questions, setQuestions] = useState(false);
  return (
    <MobileFrame>
      <div className="flex flex-1 flex-col pb-[150px] bg-[var(--color-bg-default)]">
        <LibappHeader variant="preconnection" />
        <div className="mt-16 px-6">
          <LibappGauge value={56} label="Seuil du compte">
            <p className="m-0 text-[22px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>Bienvenue</p>
            <p className="m-0 flex items-center gap-2 text-[24px] font-bold">{show ? "1 245 €" : "**** €"}<LibappButtonIcon variantStyle="Tertiary" aria-label={show ? "Masquer le solde" : "Afficher le solde"} onClick={() => setShow(!show)} icon={<AppIcon name={show ? "eye-off" : "eye"} size={24} />} /></p>
            <p className="m-0 text-[12px] text-[var(--color-text-secondary)]">Soit 56% du seuil max. configuré</p>
          </LibappGauge>
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 px-6">
          <LibappButton variant="primary" size="lg">Accéder à mes comptes</LibappButton>
          <LibappButtonLink label="Aides & urgences" />
          <LibappButtonLink label="Informations légales" onClick={() => setLegal(true)} />
        </div>
      </div>
      <LibAppDrawer open={legal} onClose={() => setLegal(false)} title="Informations légales">
        <div className="flex flex-col gap-6 py-4">{["Mentions légales", "Cookies", "Déclaration d'accessibilité"].map(label => <LibappButtonLink statusIcon="Right" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />} key={label} label={label} onClick={() => setLegal(false)} className="justify-between" />)}</div>
      </LibAppDrawer>
      <LibAppDrawer open={questions} onClose={() => setQuestions(false)} title="Posez-moi une question" collapsedContent={
        <LibappTile type="SoBot" title="Posez-moi une question" subtitle="Je veux une attestation d'assurance" onClick={() => setQuestions(true)} className="max-w-none rounded-b-none rounded-t-[var(--drawer-radius-top)] border-0 shadow-none [&>div:last-child>svg]:rotate-180" />
      }>
        <p className="m-0 py-4 text-[14px]">Je veux une attestation d'assurance</p>
      </LibAppDrawer>
    </MobileFrame>
  );
}
