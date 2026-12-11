import { useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { Switch } from "@/components/screens/Gaps";
import { LibappAmountTile } from "@/components/ui/LibappAmountTile";
import { LibappAppTour } from "@/components/ui/LibappAppTour";
import { LibappButton, type ButtonSize, type ButtonTone } from "@/components/ui/LibappButton";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappCBDetail } from "@/components/ui/LibappCBDetail";
import { LibappCarousseldot } from "@/components/ui/LibappCarousseldot";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";
import { LibappGauge } from "@/components/ui/LibappGauge";
import { LibappGroupTile } from "@/components/ui/LibappGroupTile";
import { LibappHeader, type HeaderVariant } from "@/components/ui/LibappHeader";
import { LibappInput, type InputState, type InputStyle } from "@/components/ui/LibappInput";
import { LibappMessageInfo, type MessageInfoStatus } from "@/components/ui/LibappMessageInfo";
import { LibappModal } from "@/components/ui/LibappModal";
import { LibappOptionCard } from "@/components/ui/LibappOptionCard";
import { LibappProgressBar } from "@/components/ui/LibappProgressBar";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappReviveCategory } from "@/components/ui/LibappReviveCategory";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappSearchbar, type SearchbarState } from "@/components/ui/LibappSearchbar";
import { LibappSecretcode } from "@/components/ui/LibappSecretcode";
import { SecretcodeDemo } from "@/components/screens/SecretcodeDemo";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";
import { LibappTabs } from "@/components/ui/LibappTabs";
import { LibappTile, type TileType } from "@/components/ui/LibappTile";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappToaster, type ToasterStatus } from "@/components/ui/LibappToaster";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { Tag, type TagColor, type TagType } from "@/components/ui/Tag";
import { Tooltips, type TooltipPosition } from "@/components/ui/Tooltips";
import type { CardType } from "@/assets/cards/catalog";

export const Route = createFileRoute("/composants")({
  head: () => ({
    meta: [
      { title: "Catalogue des composants | App-UI-kit" },
      { name: "description", content: "Tous les composants LibApp et leurs états, pour vérifier visuellement leur conformité." },
      { property: "og:title", content: "Catalogue des composants | App-UI-kit" },
      { property: "og:description", content: "Tous les composants LibApp et leurs états." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ComposantsPage,
});

const noop = () => {};

const SECTIONS = [
  "Button", "ButtonIcon", "ButtonLink", "Input", "Searchbar", "Checkbox", "Interrupteur système",
  "Secretcode", "Tabs", "Tabbar", "Header", "Title", "Tile", "GroupTile", "Widget", "CBDetail", "AmountTile",
  "OptionCard", "Quickaccess", "ReviveHome", "ReviveHomeOffers", "ReviveCategory", "Carousseldot", "Gauge",
  "ProgressBar", "ProgressStep", "MessageInfo", "Tag", "Tooltips", "Toaster", "Modal", "AppTour", "Drawer",
] as const;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Section({ name, children }: { name: (typeof SECTIONS)[number]; children: ReactNode }) {
  return (
    <section id={slug(name)} className="flex scroll-mt-4 flex-col gap-3 border-t border-[var(--color-border-tertiary)] pt-6">
      <h2 className="m-0 text-[20px] font-bold text-[var(--color-text-primary)]">{name}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Case({ label, children, dark = false, fullWidth = false }: { label: string; children: ReactNode; dark?: boolean; fullWidth?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-semibold text-[var(--color-text-secondary)]">{label}</span>
      <div className={`relative ${fullWidth ? "-mx-4" : "rounded-[8px] p-3"} ${dark ? "bg-[var(--color-bg-brand-default)]" : "bg-[var(--color-bg-surface)]"}`}>{children}</div>
    </div>
  );
}

function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <LibappButton variant="secondary" size="lg" onClick={onClick}>{label}</LibappButton>;
}

function ComposantsPage() {
  const [checked, setChecked] = useState(true);
  const [sw, setSw] = useState(true);
  const [tab, setTab] = useState("comptes");
  const [dot, setDot] = useState(1);
  const [drawer, setDrawer] = useState(false);
  const [modal, setModal] = useState(false);
  const [tour, setTour] = useState(false);
  const [toast, setToast] = useState<ToasterStatus | null>(null);

  const sizes: ButtonSize[] = ["lg", "sm"];
  const tones: ButtonTone[] = ["default", "inverse"];
  const inputs: { style: InputStyle; state: InputState; value: string; label: string; extra?: object }[] = [
    { style: "Field", state: "Default", value: "", label: "Champ / défaut" },
    { style: "Field", state: "Filled", value: "Jean Dupont", label: "Champ / rempli" },
    { style: "Field", state: "Focus", value: "Jean", label: "Champ / focus" },
    { style: "Field", state: "Helper", value: "", label: "Champ / aide", extra: { helperText: "8 caractères minimum" } },
    { style: "Field", state: "Error", value: "abc", label: "Champ / erreur", extra: { errorMessage: "Identifiant invalide" } },
    { style: "Field", state: "Valid", value: "12345678", label: "Champ / valide" },
    { style: "Field", state: "ReadOnly", value: "FR76 3000 3000", label: "Champ / lecture seule" },
    { style: "Field", state: "Textarea", value: "", label: "Zone de texte" },
    { style: "Password", state: "Filled", value: "secret12", label: "Mot de passe" },
    { style: "Quantity", state: "Default", value: "2", label: "Quantité" },
    { style: "Inputs price", state: "Default", value: "150", label: "Montant", extra: { currency: "€", showCurrency: true } },
    { style: "Inputs transfert", state: "Default", value: "250", label: "Montant de virement", extra: { currency: "€", showCurrency: true } },
    { style: "Inputs Action", state: "Default", value: "", label: "Champ avec action" },
  ];
  const tiles: TileType[] = ["CompteDetail", "CompteDetail Disabled", "Tile Avatar", "SoBot"];
  const cardTypes: CardType[] = ["Visa", "Visa Evolution", "Visa Premier", "Visa Infinite", "Mastercard", "Gold Mastercard", "Service Eclair CIRRUS"];
  const statuses: MessageInfoStatus[] = ["info", "success", "warning", "danger", "neutral"];
  const toasts: ToasterStatus[] = ["neutral", "info", "success", "warning", "danger"];
  const tagTypes: TagType[] = ["Filled", "Stroke"];
  const tagColors: TagColor[] = ["Red", "Grey", "Default", "Light"];
  const positions: TooltipPosition[] = ["Top", "Bottom", "Left", "Right"];
  const headers: HeaderVariant[] = ["home-tabs", "search-actions", "logout-only", "overlap", "preconnection"];
  const tabIds: TabId[] = ["accueil", "virements", "cartes", "sobot", "menu"];
  const searchStates: SearchbarState[] = ["default", "error"];
  const icon = <AppIcon name="send" size={24} />;

  return (
    <MobileFrame>
      <div className="flex flex-col gap-6 px-4 py-6 pb-[200px]">
        <Link to="/" className="text-[14px] font-semibold text-[var(--color-text-secondary)]">← Accueil du kit</Link>
        <LibappTitle title="Catalogue des composants" size="H1" />
        <p className="m-0 text-[16px] text-[var(--color-text-secondary)]">Chaque composant du kit avec ses variantes et ses états. Le focus se vérifie au clavier (touche Tab).</p>
        <nav aria-label="Sommaire" className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${slug(s)}`} className="rounded-full bg-[var(--color-bg-brand-light)] px-3 py-1 text-[14px] font-semibold text-[var(--color-text-primary)]">{s}</a>
          ))}
        </nav>

        <Section name="Button">
          {(["primary", "secondary"] as const).map((v) => (
            <Case key={`${v}-max`} label={`${v} — libellé à la longueur maximum (22 / 10 caractères)`}>
              <div className="flex flex-col items-start gap-2">
                <LibappButton variant={v}>Accéder à mes comptes</LibappButton>
                <LibappButton variant={v} size="sm">Encaisser</LibappButton>
              </div>
            </Case>
          ))}
          {(["primary", "secondary"] as const).flatMap((v) => tones.map((t) => (
            <Case key={`${v}-${t}`} label={`${v} — ${t === "default" ? (v === "primary" ? "rouge" : "gris foncé") : "blanc"} — 248×48 / 120×36`}>
              <div className={`flex flex-col items-start gap-2 rounded-lg p-3 ${t === "inverse" ? "bg-[var(--color-bg-brand-default)]" : ""}`}>
                {sizes.map((s) => <LibappButton key={s} variant={v} tone={t} size={s}>{s === "lg" ? "Continuer" : "Valider"}</LibappButton>)}
                <LibappButton variant={v} tone={t} icon={icon}>Icône à gauche</LibappButton>
              </div>
            </Case>
          )))}
          {tones.map((t) => (
            <Case key={`tertiary-${t}`} label={`tertiary — ${t === "default" ? "rouge" : "blanc"} — pictogramme obligatoire`}>
              <div className={`flex flex-col items-start gap-2 rounded-lg p-3 ${t === "inverse" ? "bg-[var(--color-bg-brand-default)]" : ""}`}>
                <LibappButton variant="tertiary" tone={t} icon={icon}>Icône à gauche</LibappButton>
                <LibappButton variant="tertiary" tone={t} icon={icon} iconPosition="right">Icône à droite</LibappButton>
              </div>
            </Case>
          ))}
        </Section>

        <Section name="ButtonIcon">
          <Case label="Primary / Secondary / Tertiary / avec focus">
            <div className="flex gap-3">
              <LibappButtonIcon icon={icon} variantStyle="Primary" aria-label="Primary" />
              <LibappButtonIcon icon={icon} variantStyle="Secondary" aria-label="Secondary" />
              <LibappButtonIcon icon={icon} variantStyle="Tertiary" aria-label="Tertiary" />
              <LibappButtonIcon icon={icon} variantStyle="Primary" showFocus aria-label="Focus" />
            </div>
          </Case>
        </Section>

        <Section name="ButtonLink">
          <Case label="Libellé court"><LibappButtonLink label="Voir le détail" statusIcon="Right" icon={icon} /></Case>
          <Case label="Flèche (4 px) vs pictogramme (8 px)"><div className="flex flex-col items-start gap-2"><LibappButtonLink label="Flèche à gauche" statusIcon="Left" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="rotate-90" />} /><LibappButtonLink label="Pictogramme à droite" statusIcon="Right" icon={icon} /><LibappButton variant="tertiary" iconType="arrow" iconPosition="right" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />}>Tertiaire flèche</LibappButton></div></Case>
          <Case label="Chevron à droite (remplace ChevronButton)"><LibappButtonLink label="Informations légales" statusIcon="Right" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />} /></Case>
          {(["Default", "Dark"] as const).map((t) => (
            <Case key={t} label={`Thème ${t}`} dark={t === "Dark"}>
              <div className="flex flex-col items-start gap-2">
                <LibappButtonLink label="Sans icône" statusIcon="Inactive" theme={t} />
                <LibappButtonLink label="Icône à gauche" statusIcon="Left" theme={t} icon={icon} />
                <LibappButtonLink label="Icône à droite" statusIcon="Right" theme={t} icon={icon} />
              </div>
            </Case>
          ))}
        </Section>

        <Section name="Input">
          <Case label="Avec info-bulle (toucher ou clavier)">
            <LibappInput label="Montant du projet" value="" onChange={noop} infoText="Indiquez le coût total du projet, hors frais de notaire." />
          </Case>
          {inputs.map((i) => (
            <Case key={i.label} label={i.label}>
              <LibappInput label="Libellé" value={i.value} onChange={noop} placeholder="Texte d'exemple" inputStyle={i.style} state={i.state} {...i.extra} />
            </Case>
          ))}
          {(["Search", "Quantity", "Password", "Inputs transfert", "Inputs price", "Inputs Action"] as const).map((style) => (
            <Case key={`error-${style}`} label={`${style} / bulle d’erreur`}>
              <LibappInput label="Libellé" value="" onChange={noop} inputStyle={style} state="Error" errorMessage="Merci de vérifier votre saisie" />
            </Case>
          ))}
        </Section>

        <Section name="Searchbar">
          <Case label="Avec info-bulle (toucher ou clavier)">
            <LibappSearchbar label="Recherche d’opérations" value="" onChange={noop} infoText="Recherchez par libellé, montant ou nom du bénéficiaire." />
          </Case>
          {searchStates.map((s) => (
            <Case key={s} label={s}>
              <LibappSearchbar value="" onChange={noop} placeholder="Rechercher" label="Recherche" state={s} {...(s === "error" ? { errorMessage: "Aucun résultat" } : {})} />
            </Case>
          ))}
          <Case label="Dans un en-tête"><LibappSearchbar value="virement" onChange={noop} context="header" label="Recherche" /></Case>
        </Section>

        <Section name="Checkbox">
          <Case label="Interactif (coché / décoché)"><LibappCheckbox label="J'accepte les conditions" checked={checked} onChange={setChecked} /></Case>
          <Case label="Non coché"><LibappCheckbox label="Option" checked={false} onChange={noop} /></Case>
          <Case label="Erreur"><LibappCheckbox label="J'accepte les conditions" checked={false} onChange={noop} errorMessage="Merci d'accepter les conditions" /></Case>
        </Section>

        <Section name="Interrupteur système">
          <Case label="iOS"><Switch label="Notifications (iOS)" checked={sw} onChange={setSw} platform="ios" /></Case>
          <Case label="Android"><Switch label="Notifications (Android)" checked={sw} onChange={setSw} platform="android" /></Case>
          <Case label="Désactivé"><Switch label="Option indisponible" checked={false} onChange={noop} platform="ios" /></Case>
        </Section>

        <Section name="Secretcode">
          {[0, 3, 6].map((n) => <Case key={n} label={`${n} chiffre(s) saisi(s)`}><LibappSecretcode filledCount={n} onDelete={noop} /></Case>)}
          <Case label="Erreur — saisie incomplète"><LibappSecretcode filledCount={3} onDelete={noop} state="error" errorMessage="Saisissez les 6 chiffres de votre code secret." /></Case>
          <Case label="Erreur — code incorrect"><LibappSecretcode filledCount={6} onDelete={noop} state="error" errorMessage="Le code secret saisi est incorrect. Il vous reste 2 tentatives." /></Case>
          <Case label="Démo interactive (code 123456)"><SecretcodeDemo /></Case>
        </Section>

        <Section name="Tabs">
          <Case label="Noir, 2 rubriques (trait rouge)" fullWidth><LibappTabs color="black" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Opérations" }, { id: "budget", label: "À venir" }]} /></Case>
          <Case label="Noir, 4 rubriques" fullWidth><LibappTabs color="black" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Comptes" }, { id: "budget", label: "Emprunter" }, { id: "e", label: "Épargner" }, { id: "a", label: "Assurer" }]} /></Case>
          <Case label="Blanc, 2 rubriques (trait blanc)" dark fullWidth><div className="pt-4 pb-12"><LibappTabs color="white" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Opérations" }, { id: "budget", label: "À venir" }]} /></div></Case>
          <Case label="Blanc, 4 rubriques" dark fullWidth><div className="pt-4 pb-12"><LibappTabs color="white" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Comptes" }, { id: "budget", label: "Emprunter" }, { id: "e", label: "Épargner" }, { id: "a", label: "Assurer" }]} /></div></Case>
        </Section>

        <Section name="Tabbar">
          {tabIds.map((t) => (
            <Case key={t} label={`Onglet ${t} sélectionné`}><LibappTabbar activeTab={t} onTabChange={noop} className="!static" /></Case>
          ))}
          <Case label="Avec pastille"><LibappTabbar activeTab="accueil" onTabChange={noop} badges={{ menu: true }} className="!static" /></Case>
          <Case label="SG IA, conversation en cours"><LibappTabbar activeTab="accueil" onTabChange={noop} assistantConversation className="!static" /></Case>
        </Section>

        <Section name="Header">
          {headers.map((h) => (
            <Case key={h} label={h === "preconnection" ? "Pré-connexion — Jauge" : h}>
              <LibappHeader variant={h} title="Mes comptes" tabs={["Comptes", "Budget"]} activeTab="Comptes" onTabChange={noop} onBack={noop} onSearch={noop} onMore={noop} onContact={noop} onNotifications={noop} onLogout={noop} className="!static" />
            </Case>
          ))}
        </Section>

        <Section name="Title">
          <Case label="H1"><LibappTitle title="Titre H1" size="H1" /></Case>
          <Case label="H2 avec menu"><LibappTitle title="Titre H2" size="H2" onDotsClick={noop} /></Case>
        </Section>

        <Section name="Tile">
          {tiles.map((t) => (
            <Case key={t} label={t}><LibappTile type={t} title="Compte courant" subtitle="N° 0123456789" amount="1 250,00 €" avatarInitials="JD" onClick={noop} /></Case>
          ))}
        </Section>

        <Section name="GroupTile">
          {[{ v: true, t: true, l: "Visuel + texte" }, { v: false, t: true, l: "Sans visuel" }, { v: true, t: false, l: "Sans sous-titre" }].map((c) => (
            <Case key={c.l} label={c.l}>
              <LibappGroupTile aria-label={c.l} showVisual={c.v} showText={c.t} items={[
                { title: "Mon profil", subtitle: "Coordonnées", visual: <AppIcon name="user" />, onClick: noop },
                { title: "Sécurité", subtitle: "Code et biométrie", visual: <AppIcon name="shield" />, onClick: noop },
                { title: "Paramètres", subtitle: "Notifications", visual: <AppIcon name="settings" />, onClick: noop },
              ]} />
            </Case>
          ))}
        </Section>

        <Section name="Widget">
          <Case label="Compte + cartes"><LibappWidget type="Compte" title="Comptes courants" onDotsClick={noop} account={{ label: "Compte courant", number: "N° 0123456789", amount: "1 250,00 €" }} cards={[{ label: "Visa Premier", number: "•••• 1234", amount: "-120,00 €", cardType: "Visa Premier", tag: "Débit différé" }]} /></Case>
          <Case label="Epargne"><LibappWidget type="Epargne" title="Épargne" account={{ label: "Livret A", number: "N° 98765", amount: "5 400,00 €" }} /></Case>
          <Case label="Credit"><LibappWidget type="Credit" title="Crédits" account={{ label: "Prêt immobilier", number: "N° 4567" }} /></Case>
          {(["Assurance", "Carbo", "Bourse", "Banxup", "Synoe", "Mandats", "Patrimoine"] as const).map((t) => (
            <Case key={t} label={t}><LibappWidget type={t} title={t} service={{ label: t, description: "Description du service", visual: <AppIcon name="shield" />, onClick: noop }} /></Case>
          ))}
          <Case label="Cashback"><LibappWidget type="Cashback" title="Cashback" cashback={{ amount: "12,40 €", pending: "3,10 € en attente", ctaLabel: "Mes offres", onCta: noop }} /></Case>
          <Case label="Wero"><LibappWidget type="Wero" title="Wero" service={{ label: "Wero", description: "Paiement entre amis" }} actions={[{ label: "Demander", icon: <AppIcon name="hand-money-bag" /> }, { label: "QR code", icon: <AppIcon name="qr-code" /> }, { label: "Envoyer", icon: <AppIcon name="send" />, primary: true }]} /></Case>
        </Section>

        <Section name="CBDetail">
          {cardTypes.map((c) => <Case key={c} label={c}><LibappCBDetail lastFourDigits="1234" holderName="JEAN DUPONT" cardType={c} network={c.includes("Mastercard") ? "Mastercard" : "VISA"} onChangeCard={noop} onAddOption={noop} /></Case>)}
        </Section>

        <Section name="AmountTile">
          <Case label="details"><LibappAmountTile type="details" title="Budget" amount="850 €" subtitle="Ce mois-ci" detailsIntro="Comprend :" detailsList={["Loyer", "Courses"]} actionLabel="Détails" onAction={noop} /></Case>
          <Case label="progress"><LibappAmountTile type="progress" title="Objectif" amount="2 000 €" subtitle="Épargne" progressValue={60} progressLabel="60 %" /></Case>
        </Section>

        <Section name="OptionCard">
          <Case label="Non souscrit"><LibappOptionCard title="Assurance moyens de paiement" status="Non souscrit" showInfo onInfoClick={noop} onAction={noop} /></Case>
          <Case label="Actif"><LibappOptionCard title="Assurance moyens de paiement" status="Actif" onAction={noop} /></Case>
        </Section>

        <Section name="Quickaccess">
          <Case label="Secondary / Tertiary × 48 / 56">
            <div className="flex flex-wrap gap-4">
              {(["Secondary", "Tertiary"] as const).flatMap((v) => ([48, 56] as const).map((s) => (
                <LibappQuickaccess key={`${v}${s}`} label={`${v} ${s}`} icon={<AppIcon name="transfer-euro" />} variantStyle={v} size={s} onClick={noop} />
              )))}
            </div>
          </Case>
        </Section>

        <Section name="ReviveHome">
          <Case label="Notification complète"><div className="w-[300px]"><LibappReviveHome title="Opération de 100 € sur votre compte" description="Crédit" date="Aujourd'hui" onDismiss={noop} dismissLabel="Fermer" /></div></Case>
          <Case label="Sans date"><div className="w-[300px]"><LibappReviveHome title="Nouveau message de votre conseiller" description="Messagerie" showDate={false} onDismiss={noop} /></div></Case>
          <Case label="Avec tag"><div className="w-[300px]"><LibappReviveHome title="Offre réservée" description="Épargne" tagLabel="Nouveau" date="Hier" /></div></Case>
        </Section>

        <Section name="ReviveHomeOffers">
          <Case label="with-button — bannière de bord à bord" fullWidth><LibappReviveHomeOffers variant="with-button" title="Ouvrez un Livret A" subtitle="Épargnez dès 10 €" ctaLabel="Découvrir" onAction={noop} /></Case>
          <Case label="with-chevron — bannière de bord à bord" fullWidth><LibappReviveHomeOffers variant="with-chevron" title="Ouvrez un Livret A" subtitle="Épargnez dès 10 €" onAction={noop} /></Case>
        </Section>

        <Section name="ReviveCategory">
          <Case label="Défaut"><LibappReviveCategory title="Préparer sa retraite" description="Nos solutions pour anticiper." ctaLabel="Découvrir" watermarkIcon={<AppIcon name="piggy-bank" size={64} />} onAction={noop} /></Case>
        </Section>

        <Section name="Carousseldot">
          <Case label="Interactif (4 éléments)"><LibappCarousseldot totalItems={4} activeIndex={dot} onSelect={setDot} ariaLabel="Pagination" /></Case>
        </Section>

        <Section name="Gauge">
          {[0, 56, 100].map((v) => <Case key={v} label={`${v} %`}><LibappGauge value={v} label={`Seuil utilisé ${v} %`}><span className="text-[20px] font-bold">{v} %</span></LibappGauge></Case>)}
        </Section>

        <Section name="ProgressBar">
          {[0, 40, 100].map((v) => <Case key={v} label={`${v} %`}><LibappProgressBar value={v} label="Progression" showPercentage /></Case>)}
        </Section>

        <Section name="ProgressStep">
          <Case label="3 étapes, étape 1"><LibappProgressStep totalSteps={3} currentStep={1} stepTitle="Bénéficiaire" showTitleStep /></Case>
          <Case label="4 étapes, étape 2 à 50 %"><LibappProgressStep totalSteps={4} currentStep={2} currentStepProgress={50} stepTitle="Montant" showTitleStep /></Case>
          <Case label="5 étapes, dernière"><LibappProgressStep totalSteps={5} currentStep={5} stepTitle="Validation" showTitleStep /></Case>
        </Section>

        <Section name="MessageInfo">
          {statuses.map((s) => <Case key={s} label={s}><LibappMessageInfo status={s} title="Titre du message" message="Texte d'information associé." /></Case>)}
          <Case label="Sans icône ni titre"><LibappMessageInfo message="Message simple." showIcon={false} /></Case>
        </Section>

        <Section name="Tag">
          {tagTypes.map((t) => (
            <Case key={t} label={t}>
              <div className="flex flex-wrap gap-2">
                {tagColors.map((c) => <Tag key={c} label={c} type={t} color={c} />)}
                <Tag label="Fermable" type={t} showClose onClose={noop} />
              </div>
            </Case>
          ))}
        </Section>

        <Section name="Tooltips">
          {positions.map((p) => <Case key={p} label={`Flèche ${p}`}><div className="p-4"><Tooltips title="Astuce" description="Retrouvez ici vos virements." stepTag="1/3" ctaLabel="Suivant" position={p} onNext={noop} onClose={noop} className="!static" /></div></Case>)}
        </Section>

        <Section name="Toaster">
          <Case label="Ouvrir un message (en bas de l'écran)">
            <div className="flex flex-wrap gap-2">{toasts.map((t) => <OpenButton key={t} label={t} onClick={() => setToast(t)} />)}</div>
          </Case>
        </Section>

        <Section name="Modal">
          <Case label="Ouvrir"><OpenButton label="Ouvrir la fenêtre" onClick={() => setModal(true)} /></Case>
        </Section>

        <Section name="AppTour">
          <Case label="Ouvrir"><OpenButton label="Voir la visite guidée" onClick={() => setTour(true)} /></Case>
        </Section>

        <Section name="Drawer">
          <Case label="Ouvrir"><OpenButton label="Ouvrir le panneau bas" onClick={() => setDrawer(true)} /></Case>
        </Section>
      </div>

      <LibappToaster open={toast !== null} message={`Message ${toast ?? ""}`} status={toast ?? "neutral"} onClose={() => setToast(null)} />
      <LibappModal open={modal} onClose={() => setModal(false)} title="Titre de la fenêtre" description="Description de la fenêtre." primaryAction={{ label: "Valider", onClick: () => setModal(false) }} secondaryAction={{ label: "Annuler", onClick: () => setModal(false) }} />
      <LibappAppTour open={tour} title="Bienvenue" description="Découvrez votre nouvelle application." primaryLabel="Commencer" secondaryLabel="Plus tard" onPrimaryClick={() => setTour(false)} onSecondaryClick={() => setTour(false)} onClose={() => setTour(false)} />
      <LibAppDrawer open={drawer} onClose={() => setDrawer(false)} title="Panneau bas" showHandle showCloseButton>
        <p className="m-0 text-[16px]">Contenu du panneau.</p>
      </LibAppDrawer>
    </MobileFrame>
  );
}
