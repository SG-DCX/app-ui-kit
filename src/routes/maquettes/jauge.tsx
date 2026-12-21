import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import regionalLogo from "@/assets/logos/Libapp_Logo_SG.svg";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappTile } from "@/components/ui/LibappTile";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { LibappJauge } from "@/components/ui/LibappJauge";
import { LibappToaster } from "@/components/ui/LibappToaster";
import { useNativeNavigation } from "@/components/screens/native-navigation";

export const Route = createFileRoute("/maquettes/jauge")({
  head: () => ({ meta: [{ title: "Maquette — Jauge | App-UI-kit" }, { name: "description", content: "Écran pré-connexion avec jauge, notifications et accès à SG IA." }, { property: "og:title", content: "Maquette — Jauge | App-UI-kit" }, { property: "og:description", content: "Accueil avant connexion avec jauge et question à SG IA dans un panneau bas." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { navigate } = useNativeNavigation();
  const [show, setShow] = useState(true);
  const [legal, setLegal] = useState(false);
  const [questions, setQuestions] = useState(false);
  const [message, setMessage] = useState("");
  const notify = (label: string) => setMessage(`${label} : écran non fourni.`);
  return (
    <MobileFrame>
      <div className="flex flex-1 flex-col bg-[var(--color-bg-surface)] pb-[220px]">
        <LibappHeader
          variant="preconnection-actions"
          notificationCount={2}
          onInfo={() => setLegal(true)}
          onNotifications={() => notify("Notifications")}
          logo={<img src={regionalLogo} alt="SG Auvergne Rhône Alpes" width={143} height={28} className="block h-7 w-auto" />}
        />
        <div className="mt-24 px-6">
          <LibappJauge value={56} amount="2 345,56 €" hidden={!show} onToggleHidden={() => setShow(!show)} />
        </div>
        <div className="mt-24 flex flex-col items-center gap-6 px-4">
          <LibappButton variant="primary" size="lg" onClick={() => void navigate({ to: "/maquettes/connexion" })}>Accéder à mes comptes</LibappButton>
          <LibappButtonLink label="Aides & urgences" onClick={() => notify("Aides & urgences")} />
        </div>
      </div>
      <LibAppDrawer open={legal} onClose={() => setLegal(false)} title="Informations légales">
        <div className="flex flex-col gap-6 py-4">{["Mentions légales", "Cookies", "Déclaration d'accessibilité"].map(label => <LibappButtonLink statusIcon="Right" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />} key={label} label={label} onClick={() => setLegal(false)} className="justify-between" />)}</div>
      </LibAppDrawer>
      <LibAppDrawer open={questions} onClose={() => setQuestions(false)} title="Poser une question à SG IA" collapsedContent={
        <LibappTile
          type="SoBot"
          visualVariant="plain"
          title="Poser une question à SG IA"
          subtitle="Je veux une attestation d’assurance"
          leadingIcon={<AppIcon name="sg-ia" size={32} />}
          trailingIcon={<AppIcon name="chevron-up" size={24} />}
          onClick={() => setQuestions(true)}
          className="max-w-none rounded-b-none rounded-t-[var(--drawer-radius-top)] pb-8 shadow-none [&_button]:items-start"
        />
      }>
        <p className="m-0 py-4 text-[14px]">Je veux une attestation d’assurance</p>
      </LibAppDrawer>
      <LibappToaster open={Boolean(message)} message={message} onClose={() => setMessage("")} />
    </MobileFrame>
  );
}
