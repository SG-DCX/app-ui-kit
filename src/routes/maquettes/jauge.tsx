import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing } from "@/components/screens/Gaps";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";

export const Route = createFileRoute("/maquettes/jauge")({
  head: () => ({ meta: [{ title: "Maquette — Jauge | App-UI-kit" }, { name: "description", content: "Écran pré-connexion avec jauge et panneau de questions." }, { property: "og:title", content: "Maquette — Jauge | App-UI-kit" }, { property: "og:description", content: "Accueil avant connexion avec jauge et assistance dans un panneau bas." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [show, setShow] = useState(false);
  const [legal, setLegal] = useState(false);
  const [questions, setQuestions] = useState(false);
  const t = { color: "var(--color-text-primary)" };
  return (
    <MobileFrame>
      <div className="flex flex-1 flex-col" style={{ background: "var(--color-bg-surface)" }}>
        <Missing name="Header pré-connexion (logo régional, fond blanc)">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-bold" style={{ ...t, fontFamily: "var(--font-heading)" }}>SG <span className="text-[11px]" style={{ color: "var(--color-text-brand-default)" }}>AUVERGNE RHÔNE ALPES</span></span>
            <span className="flex gap-3"><button aria-label="Mentions légales" onClick={() => setLegal(true)}><AppIcon name="info" size={20} /></button><AppIcon name="bell" size={20} aria-label="Notifications" /></span>
          </div>
        </Missing>
        <div className="mt-6 px-6">
          <Missing name="Jauge de seuil">
            <div className="relative mx-auto flex h-[180px] w-[280px] flex-col items-center justify-end overflow-hidden">
              <div className="absolute top-0 h-[280px] w-[280px] rounded-full border-[14px]" style={{ borderColor: "var(--primitive-color-grey-300)", borderTopColor: "var(--color-bg-status-success)", borderLeftColor: "var(--color-bg-status-success)", transform: "rotate(-20deg)" }} />
              <p className="text-[22px] font-bold" style={{ ...t, fontFamily: "var(--font-heading)" }}>Bienvenue</p>
              <p className="flex items-center gap-2 text-[24px] font-bold" style={t}>{show ? "1 245 €" : "**** €"}<button aria-label={show ? "Masquer le solde" : "Afficher le solde"} onClick={() => setShow(!show)}>{show ? <AppIcon name="eye-off" size={18} /> : <AppIcon name="eye" size={18} />}</button></p>
              <p className="pb-2 text-[12px]" style={{ color: "var(--color-text-secondary)" }}>Soit 56% du seuil max. configuré</p>
            </div>
          </Missing>
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 px-6">
          <LibappButton variant="primary" size="lg">Accéder à mes comptes</LibappButton>
          <LibappButtonLink label="Aides & urgences" />
        </div>
        <div className="mt-auto p-4"><LibappTile type="SoBot" title="Posez-moi une question" subtitle="Je veux une attestation d'assurance" onClick={() => setQuestions(true)} /></div>
      </div>
      <LibAppDrawer open={legal} onClose={() => setLegal(false)} title="Informations légales"><p className="text-[14px]">Mentions légales (contenu d'exemple).</p></LibAppDrawer>
      <LibAppDrawer open={questions} onClose={() => setQuestions(false)} title="Posez-moi une question">
        <p className="m-0 py-4 text-[14px]">Je veux une attestation d'assurance</p>
      </LibAppDrawer>
    </MobileFrame>
  );
}
