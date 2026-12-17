import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Missing, Card, Row, Accordion } from "@/components/screens/Gaps";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/proposition")({
  head: () => ({ meta: [{ title: "Maquette — Proposition de financement | App-UI-kit" }, { name: "description", content: "Résultat de la simulation de financement." }, { property: "og:title", content: "Maquette — Proposition de financement | App-UI-kit" }, { property: "og:description", content: "Résultat de la simulation de financement." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Banner({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Missing name="Carte à bandeau titre foncé">
      <div className="overflow-hidden rounded-lg" style={{ background: "var(--color-bg-surface)" }}>
        <p className="py-2 text-center text-[12px] font-bold" style={{ background: "var(--primitive-color-blue-950)", color: "var(--color-text-inverse)" }}>{title}</p>
        <div className="p-4">{children}</div>
      </div>
    </Missing>
  );
}

function Page() {
  const navigate = useNavigate();
  const [nav, setNav] = useState<TabId>("autres");
  const s = { color: "var(--color-text-secondary)" };
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="search-actions" title="Simulateur de financement" onBack={() => navigate({ to: "/maquettes" })} />
        <div className="mt-4 flex flex-col gap-4 px-4">
          <div><LibappTitle title="Votre projet d'achat" size="H1" /><p className="text-[12px]" style={s}>Simulation de financement réalisée le 14/11/2025</p></div>
          <LibappMessageInfo message="Bonne nouvelle ! Votre projet semble finançable*, découvrez le résultat." />
          <Banner title="POUR UN BIEN À 450 000 €">
            <p className="text-center text-[13px]">Mensualité hors assurance</p>
            <p className="text-center text-[24px] font-bold" style={{ fontFamily: "var(--font-heading)" }}>2 300,00 €<span className="text-[12px]">/mois</span></p>
            <Row label="Taux débiteur fixe" value="3,45 %" bold /><Row label="Durée du crédit" value="25 ans" bold /><Row label="Montant à emprunter" value="451 500 €" bold />
            <div className="mt-3 flex justify-center"><LibappButtonLink label="Voir la simulation en détail" statusIcon="Left" icon={<AppIcon name="file" size={16} />} /></div>
          </Banner>
          <Card className="text-center">
            <LibappTitle title="Poursuivez votre projet" size="H2" />
            <p className="my-2 text-[13px]" style={s}>Votre Conseiller vous accompagne en agence ou par téléphone pour répondre à vos questions, ajuster votre projet, et initier une demande de financement.</p>
            <LibappButton variant="primary" size="lg" icon={<AppIcon name="calendar" size={16} />}>Prendre rendez-vous</LibappButton>
          </Card>
          <Banner title="VOTRE PROJET IMMOBILIER">
            <Row label="Montant de l'acquisition" value="450 000 €" bold /><Row label="Coût des travaux" value="20 000 €" bold /><Row label="Apport réévalué" value="53 000 €" bold />
            <p className="mt-4 text-center font-bold">Testez différents scénarios</p>
            <p className="my-2 text-center text-[12px]" style={s}>Modifiez les valeurs ci-dessus pour tester différents scénarios et obtenir un nouveau résultat.</p>
            <div className="flex justify-center"><LibappButton variant="secondary" size="lg" icon={<AppIcon name="edit" size={16} />}>Ajuster mon projet</LibappButton></div>
          </Banner>
          <LibappTitle title="La simulation en détail" size="H2" />
          <Card><p className="text-[12px]" style={s}>Retrouvez les documents réglementaires relatifs à votre simulation dans votre Messagerie Sécurisée. Accédez à votre avis de faisabilité, un atout pour appuyer votre offre d'achat.</p><div className="mt-2"><LibappButtonLink label="Télécharger mon avis de faisabilité" /></div></Card>
          <Accordion title="Taux et mensualités">
            <Row label="Taux débiteur fixe" value="3,45 %" /><Row label="TAEG" value="3,50 %" /><Row label="Mensualité avec assurance" value="2450 € / mois" /><Row label="Mensualité sans assurance" value="2300 € / mois" bold />
            <LibappMessageInfo className="mt-3" message="L'assurance est obligatoire pour sécuriser votre crédit. Elle vous protège en cas d'imprévu (décès, invalidité, etc.)." />
          </Accordion>
          <Accordion title="Assurance"><Row label="Cotisation mensuelle" value="75 €" /><Row label="TAEA" value="0,66 %" /><Row label="Coût à 8 ans" value="4 800,10 €" /><Row label="Coût total" value="9 000,01 €" bold /></Accordion>
          <Accordion title="Financement du projet">
            {([["Montant de l'acquisition", "450 000 €"], ["Frais de mobilier", "+ 7 500 €"], ["Coût des travaux estimés", "+ 20 000 €"], ["Frais de notaire estimés", "+ 15 000 €"], ["Frais d'agence", "+ 10 000 €"], ["Frais de garantie", "+ 1 000 €"], ["Frais de dossier", "+ 1 000 €"]] as [string, string][]).map(([l, x]) => <Row key={l} label={l} value={x} />)}
            <Row label="Coût total du projet" value="504 500 €" bold /><Row label="Apport réévalué" value="-53 000 €" /><Row label="Montant à emprunter" value="451 500 €" bold />
          </Accordion>
          <Accordion title="Coût du crédit">
            {([["Intérêt du prêt", "228 000 €"], ["Assurance emprunteur", "+ 34 600 €"], ["Frais de dossier", "+ 4 500 €"], ["Frais de garantie", "+ 1 000 €"], ["Frais de tenue de compte", "+ 2 000 €"], ["Autres frais", "+ 2 000 €"]] as [string, string][]).map(([l, x]) => <Row key={l} label={l} value={x} />)}
            <Row label="Coût total du crédit" value="504 500 €" bold />
            <LibappMessageInfo className="mt-3" message="Ce montant inclut l'ensemble des frais liés au financement sur toute la durée du prêt : intérêts, frais bancaires et assurance emprunteur." />
          </Accordion>
          <p className="text-[11px]" style={s}>*Le résultat affiché correspond à une simulation de financement réalisée à partir des informations connues à ce stade du parcours. Il ne constitue ni un accord de principe, ni une offre de crédit.</p>
          <div className="flex justify-center pb-4"><LibappButton variant="primary" size="lg" icon={<AppIcon name="calendar" size={16} />}>Prendre rendez-vous</LibappButton></div>
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="simulator" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}
