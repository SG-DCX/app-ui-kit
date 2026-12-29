import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AvenirIcon } from "@/components/icons/AvenirIcon";
import { AppIcon } from "@/components/icons/AppIcon";
import { Switch, StatusTag } from "@/components/screens/Gaps";
import { sectionStatuses, statusOf, type ComponentStatus } from "@/lib/component-status";
import { LibappAmountTile } from "@/components/ui/LibappAmountTile";
import { LibappAppTour } from "@/components/ui/LibappAppTour";
import { LibappButton, type ButtonSize, type ButtonTone } from "@/components/ui/LibappButton";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappButtonAction } from "@/components/ui/LibappButtonAction";
import { LibappCBDetail } from "@/components/ui/LibappCBDetail";
import { LibappCarousseldot } from "@/components/ui/LibappCarousseldot";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";
import { LibappJauge } from "@/components/ui/LibappJauge";
import { LibappGroupTile } from "@/components/ui/LibappGroupTile";
import { LibappHeader, type HeaderVariant } from "@/components/ui/LibappHeader";
import { LibappInput, type InputState, type InputStyle } from "@/components/ui/LibappInput";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { LibappModal } from "@/components/ui/LibappModal";
import { LibappOptionCard } from "@/components/ui/LibappOptionCard";
import { LibappProfileCard } from "@/components/ui/LibappProfileCard";
import { LibappProgressBar } from "@/components/ui/LibappProgressBar";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappRevive } from "@/components/ui/LibappRevive";
import reviveVisual from "@/assets/photography/revive-visuel-exemple.jpg.asset.json";
import { LibappSearchbar } from "@/components/ui/LibappSearchbar";
import { LibappSecretcode } from "@/components/ui/LibappSecretcode";
import { SecretcodeDemo } from "@/components/screens/SecretcodeDemo";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";
import { LibappTabs } from "@/components/ui/LibappTabs";
import { LibappTile, type TileType } from "@/components/ui/LibappTile";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappToaster, type ToasterStatus } from "@/components/ui/LibappToaster";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { Tag } from "@/components/ui/Tag";
import { Tooltips, type TooltipPosition } from "@/components/ui/Tooltips";
import { TooltipsSpotlight } from "@/components/ui/TooltipsSpotlight";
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

const GROUPS = [
  { name: "Actions", items: ["Button", "ButtonAction", "ButtonIcon", "ButtonLink"] },
  { name: "Saisie", items: ["Input", "Searchbar", "Checkbox", "Interrupteur système", "Secretcode"] },
  { name: "Navigation", items: ["Header", "Tabs", "Tabbar", "Carousseldot", "ProgressStep", "ProgressBar"] },
  { name: "Contenus", items: ["Title", "Tile", "GroupTile", "ProfileCard", "Widget", "CBDetail", "AmountTile", "OptionCard", "Quickaccess", "Jauge"] },
  { name: "Revive", items: ["ReviveHome", "ReviveHomeOffers", "Revive"] },
  { name: "Retours et superpositions", items: ["MessageInfo", "Tag", "Tooltips", "Toaster", "Modal", "AppTour", "Drawer"] },
] as const;
type SectionName = (typeof GROUPS)[number]["items"][number];

/** Sections dont la largeur suit l'écran : comparées en 320 / 390 / 430 px. */
const RESPONSIVE: SectionName[] = ["Header", "Tabs", "Tabbar", "Tile", "GroupTile", "ProfileCard", "Widget", "ReviveHomeOffers", "Revive", "MessageInfo", "Input", "Searchbar"];
type ViewMode = "320" | "390" | "430";

const ViewCtx = createContext<ViewMode>("390");
type StatusFilter = "all" | ComponentStatus;
const FilterCtx = createContext<StatusFilter>("all");

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "current", label: "Actuels" },
  { id: "to-verify", label: "À vérifier" },
  { id: "next", label: "Prochains" },
];

export function CatalogStatusFilter({ value, onChange }: { value: StatusFilter; onChange: (value: StatusFilter) => void }) {
  return (
    <div className="mb-5">
      <span id="status-filter-label" className="mb-2 block text-[13px] font-bold text-[var(--color-text-primary)]">Filtrer par statut</span>
      <div role="group" aria-labelledby="status-filter-label" className="grid grid-cols-2 gap-2">
        {STATUS_FILTERS.map((filter) => {
          const active = value === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(filter.id)}
              className={`min-h-10 rounded-[8px] border px-3 py-2 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-border-brand-default)] ${active ? "border-[var(--color-border-brand-default)] bg-[var(--color-bg-brand-default)] text-[var(--color-text-inverse)]" : "border-[var(--color-border-tertiary)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]"}`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Section({ name, children }: { name: SectionName; children: ReactNode }) {
  const responsive = RESPONSIVE.includes(name);
  const filter = useContext(FilterCtx);
  const statuses = sectionStatuses(name);
  if (filter !== "all" && !statuses.includes(filter)) return null;
  const own = statusOf(name);
  return (
    <section id={slug(name)} className="flex min-w-0 max-w-full scroll-mt-6 flex-col gap-4 border-t border-[var(--color-border-tertiary)] pt-8">
      <div className="flex items-baseline gap-3">
        <h2 className="m-0 text-[24px] font-bold text-[var(--color-text-primary)]">{name}</h2>
        {responsive && <span className="text-[13px] text-[var(--color-text-secondary)]">largeur adaptée à l'écran</span>}
        {own !== "current" && <StatusTag status={own} />}
        {own === "current" && statuses.includes("next") && <StatusTag status="next" name="nouvelle version" />}
      </div>
      {own === "to-verify" && (
        <p className="m-0 text-[14px] text-[var(--color-text-status-warning)]">Présence dans le Storybook non confirmée : vérifiez que ce composant existe vraiment avant de l'utiliser.</p>
      )}
      <div className="flex min-w-0 max-w-full flex-wrap items-start gap-x-8 gap-y-6">{children}</div>
    </section>
  );
}

/** Planche à l'échelle 1:1 : 390 px par défaut, sans marge ajoutée sauf les 16 px d'écran pour les composants non pleine largeur. */
function Case({ label, children, dark = false, fullWidth = false, status }: { label: string; children: ReactNode; dark?: boolean; fullWidth?: boolean; status?: "next" }) {
  const mode = useContext(ViewCtx);
  const widths: number[] = [Number(mode)];
  return (
    <div className="flex min-w-0 max-w-full flex-wrap items-start gap-4">
      {widths.map((w) => (
        <figure key={w} className="m-0 flex max-w-full shrink-0 flex-col gap-2 overflow-x-auto" style={{ width: w }}>
          <figcaption className="text-[13px] text-[var(--color-text-secondary)]">
            <span className="font-semibold text-[var(--color-text-primary)]">{label}</span> — {w} px{status && <> <StatusTag status={status} /></>}
          </figcaption>
          <div
            data-artboard={w}
            className={`relative rounded-[4px] shadow-[var(--shadow-elevated)] ${fullWidth ? "" : "px-4 py-4"} ${dark ? "bg-[var(--color-bg-brand-default)]" : "bg-[var(--color-bg-surface)]"}`}
            style={{ width: w }}
          >
            {children}
          </div>
        </figure>
      ))}
    </div>
  );
}

function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <LibappButton variant="secondary" size="lg" onClick={onClick}>{label}</LibappButton>;
}

function TooltipSpotlightDemo({ multiple = false, spotlightMode = 'separate' }: { multiple?: boolean; spotlightMode?: 'separate' | 'grouped' }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [action, setAction] = useState("Aucune action déclenchée");
  const targetRef = useRef<HTMLDivElement>(null);
  const secondTargetRef = useRef<HTMLDivElement>(null);
  const extraTargets = useMemo(() => multiple ? [secondTargetRef] : [], [multiple]);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col gap-3 pb-4">
      <div className="flex items-center gap-4 px-4 pt-4">
        <OpenButton label="Voir la visite ciblée" onClick={() => { setStep(1); setOpen(true); }} />
        <p aria-live="polite" className="m-0 text-[13px] text-[var(--color-text-secondary)]">{action}</p>
      </div>
      <div ref={containerRef} className="relative h-[620px] overflow-hidden bg-[var(--color-bg-default)]">
        <div className="flex h-full flex-col">
          <LibappHeader variant="home-tabs" onTabChange={noop} onContact={noop} onNotifications={noop} onLogout={noop} />
          <div className="flex-1 bg-[var(--color-bg-surface)] px-4 py-6">
            <LibappTitle title="Mes raccourcis" size="H2" />
            <div className="mt-6 grid grid-cols-3 items-start gap-4">
              <div ref={targetRef} className="rounded-[var(--tooltip-spotlight-radius)]">
                <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" size={32} />} onClick={() => setAction("RIB activé par le clic")} />
              </div>
              <div ref={secondTargetRef}><LibappQuickaccess label="Carbo" icon={<AppIcon name="carbo-tree" size={32} />} onClick={() => setAction("Carbo activé par le clic")} /></div>
              <LibappQuickaccess label="Banxup" icon={<AppIcon name="users" size={32} />} onClick={() => setAction("Banxup activé par le clic")} />
            </div>
          </div>
          <LibappTabbar activeTab="accueil" onTabChange={noop} />
        </div>
        <TooltipsSpotlight
          open={open}
          targetRef={targetRef}
          additionalTargetRefs={extraTargets}
          spotlightMode={spotlightMode}
          containerRef={containerRef}
          title={multiple ? "Vos raccourcis RIB et Carbo" : "RIB sur votre accueil"}
          description="Retrouvez votre RIB directement depuis vos raccourcis."
          step={step}
          totalSteps={3}
          position="Bottom"
          onNext={() => setStep((current) => (current % 3) + 1)}
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}

/** Cadre mobile du catalogue : le transform y confine les éléments en position fixe du kit. */
function OverlayStage({ height, replayLabel, onReplay, children }: { height: number; replayLabel: string; onReplay: () => void; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <div data-overlay-stage className="relative overflow-hidden bg-[var(--color-bg-default)] [transform:translateZ(0)]" style={{ height }}>
        {children}
      </div>
      <div className="p-4">
        <LibappButton variant="secondary" size="lg" aria-label={replayLabel} onClick={onReplay}>Rejouer</LibappButton>
      </div>
    </div>
  );
}

/** Ferme puis rouvre l'exemple pour rejouer son apparition. */
function useReplay() {
  const [open, setOpen] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const close = useCallback(() => setOpen(false), []);
  const reopenAfter = useCallback((delay: number, before?: () => void) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { before?.(); setOpen(true); }, delay);
  }, []);
  return { open, close, reopenAfter };
}

function ToasterDemo({ status }: { status: ToasterStatus }) {
  const { open, close, reopenAfter } = useReplay();
  const [playing, setPlaying] = useState(false);
  const onClose = useCallback(() => {
    close();
    if (playing) reopenAfter(800, () => setPlaying(false));
  }, [close, playing, reopenAfter]);
  return (
    <OverlayStage height={120} replayLabel={`Rejouer le message ${status}`} onReplay={() => { close(); reopenAfter(300, () => setPlaying(true)); }}>
      <LibappToaster open={open} message={`Message ${status}`} status={status} duration={playing ? 5000 : 0} onClose={onClose} className="bottom-4!" />
    </OverlayStage>
  );
}

function ModalDemo() {
  const { open, close, reopenAfter } = useReplay();
  const [replayed, setReplayed] = useState(false);
  return (
    <OverlayStage height={620} replayLabel="Rejouer l'ouverture de la fenêtre" onReplay={() => { close(); reopenAfter(300, () => setReplayed(true)); }}>
      <LibappModal open={open} onClose={close} trapFocus={replayed} title="Titre de la fenêtre assez long pour tenir sur deux lignes" description="Description de la fenêtre." primaryAction={{ label: "Valider", onClick: close }} secondaryAction={{ label: "Annuler", onClick: close }} />
    </OverlayStage>
  );
}

function AppTourDemo() {
  const { open, close, reopenAfter } = useReplay();
  const [replayed, setReplayed] = useState(false);
  return (
    <OverlayStage height={620} replayLabel="Rejouer la visite guidée" onReplay={() => { close(); reopenAfter(300, () => setReplayed(true)); }}>
      <LibappAppTour open={open} trapFocus={replayed} title="Bienvenue" description="Découvrez votre nouvelle application." primaryLabel="Commencer" secondaryLabel="Plus tard" onPrimaryClick={close} onSecondaryClick={close} onClose={close} />
    </OverlayStage>
  );
}

function DrawerDemo() {
  const { open, close, reopenAfter } = useReplay();
  // Au chargement du catalogue, le panneau ne prend pas le focus de la page ; « Rejouer » montre le vrai comportement.
  const [replayed, setReplayed] = useState(false);
  return (
    <OverlayStage height={620} replayLabel="Rejouer l'ouverture du panneau bas" onReplay={() => { close(); reopenAfter(300, () => setReplayed(true)); }}>
      <LibAppDrawer open={open} onClose={close} trapFocus={replayed} title="Panneau bas" showHandle showCloseButton>
        <p className="m-0 text-[16px]">Contenu du panneau.</p>
      </LibAppDrawer>
    </OverlayStage>
  );
}

function ComposantsPage() {
  const [checked, setChecked] = useState(true);
  const [sw, setSw] = useState(true);
  const [tab, setTab] = useState("comptes");
  const [dot, setDot] = useState(1);
  const [view, setView] = useState<ViewMode>("390");
  const [query, setQuery] = useState("");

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
  ];
  const tiles: TileType[] = ["CompteDetail", "CompteDetail À venir", "Tile Avatar", "SoBot"];
  const cardTypes: CardType[] = ["Visa", "Visa Evolution", "Visa Premier", "Visa Infinite", "Mastercard", "Gold Mastercard", "Service Eclair CIRRUS"];
  const toasts: ToasterStatus[] = ["info", "success", "danger"];
  const positions: TooltipPosition[] = ["Top", "Bottom", "Left", "Right"];
  const headers: HeaderVariant[] = ["home-tabs", "search-actions", "logout-only", "back-only", "overlap", "surface", "preconnection"];
  const tabIds: TabId[] = ["accueil", "virements", "cartes", "sobot", "menu"];
  const icon = <AppIcon name="chevron-down" size={16} className="-rotate-90" />;

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const filtered = useMemo(() => GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.toLowerCase().includes(query.trim().toLowerCase()) && (statusFilter === "all" || sectionStatuses(i).includes(statusFilter))) })).filter((g) => g.items.length > 0), [query, statusFilter]);

  return (
    <ViewCtx.Provider value={view}>
    <FilterCtx.Provider value={statusFilter}>
    <div className="min-h-screen bg-[var(--color-bg-default)] lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-r border-[var(--color-border-tertiary)] bg-[var(--color-bg-surface)] p-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <Link to="/kit-ui-app" className="mb-4 block text-[14px] font-semibold text-[var(--color-text-secondary)]">← Kit UI App</Link>
        <CatalogStatusFilter value={statusFilter} onChange={setStatusFilter} />
        <LibappSearchbar label="Rechercher un composant" value={query} onChange={setQuery} placeholder="Button, Header…" />
        <nav aria-label="Composants" className="mt-6 flex flex-col gap-5">
          {filtered.map((g) => (
            <section key={g.name} aria-labelledby={`groupe-${slug(g.name)}`} className="flex flex-col gap-2">
              <h2 id={`groupe-${slug(g.name)}`} className="m-0 border-l-2 border-[var(--color-border-brand-default)] bg-[var(--color-bg-default)] px-3 py-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-primary)]">{g.name}</h2>
              <div className="ml-2 flex flex-col gap-1 border-l border-[var(--color-border-tertiary)] pl-2">
                {g.items.map((i) => <a key={i} href={`#${slug(i)}`} className="rounded-[4px] px-3 py-1.5 text-[14px] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-brand-light)] hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-brand-default)]">{i}</a>)}
              </div>
            </section>
          ))}
          {filtered.length === 0 && <span className="text-[14px] text-[var(--color-text-secondary)]">Aucun composant</span>}
        </nav>
      </aside>
      <main className="flex min-w-0 flex-col gap-6 px-6 py-8 pb-[200px] lg:px-10">
        <LibappTitle title="Catalogue des composants" size="H1" />
        <p className="m-0 max-w-[720px] text-[16px] text-[var(--color-text-secondary)]">Chaque composant est posé à l'échelle réelle sur une planche de la largeur d'un écran mobile (390 px de référence). Changez la largeur pour voir le rendu sur un petit (320 px) ou un grand téléphone (430 px).</p>
        <div className="sticky top-0 z-10 -mx-6 bg-[var(--color-bg-default)] px-6 py-2 lg:-mx-10 lg:px-10">
          <div className="w-[390px] max-w-full">
            <LibappTabs color="black" activeTab={view} onTabChange={(v) => setView(v as ViewMode)} tabs={[{ id: "320", label: "320 px" }, { id: "390", label: "390 px" }, { id: "430", label: "430 px" }]} />
          </div>
        </div>

        <Section name="Button">
          {(["primary", "secondary"] as const).flatMap((v) => tones.map((t) => (
            <Case key={`${v}-${t}`} label={`${v} — ${t === "default" ? (v === "primary" ? "rouge" : "gris foncé") : "blanc"} — 248×48 / 120×36`}>
              <div className={`flex flex-col items-start gap-2 rounded-lg p-3 ${t === "inverse" ? "bg-[var(--color-bg-brand-default)]" : ""}`}>
                {sizes.map((s) => <LibappButton key={s} variant={v} tone={t} size={s}>{s === "lg" ? "Continuer" : "Valider"}</LibappButton>)}
                <LibappButton variant={v} tone={t} iconType="arrow" icon={icon}>Icône à gauche</LibappButton>
              </div>
            </Case>
          )))}
          {tones.map((t) => (
            <Case key={`tertiary-${t}`} label={`tertiary — ${t === "default" ? "rouge" : "blanc"} — pictogramme obligatoire`}>
              <div className={`flex flex-col items-start gap-2 rounded-lg p-3 ${t === "inverse" ? "bg-[var(--color-bg-brand-default)]" : ""}`}>
                <LibappButton variant="tertiary" tone={t} iconType="arrow" icon={icon}>Icône à gauche</LibappButton>
                <LibappButton variant="tertiary" tone={t} iconType="arrow" icon={icon} iconPosition="right">Icône à droite</LibappButton>
              </div>
            </Case>
          ))}
        </Section>

        <Section name="ButtonAction">
          <Case label="Deux actions de largeur égale"><div className="flex w-[308px] gap-2"><LibappButtonAction label="Changer ma carte" icon={<AppIcon name="sync" size={16} />} onClick={noop} /><LibappButtonAction label="Ajouter une option" icon={<AppIcon name="plus" size={16} />} onClick={noop} /></div></Case>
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
          <Case label="Variante avec libellé (comme les quickaccess)">
            <div className="flex gap-6">
              <LibappButtonIcon icon={<AppIcon name="chevron-down" size={32} className="-rotate-90" />} variantStyle="Primary" label="Envoyer" />
              <LibappButtonIcon icon={<AppIcon name="hand-money-bag" size={32} />} variantStyle="Secondary" label="Demander" />
              <LibappButtonIcon icon={<AppIcon name="qr-code" size={32} />} variantStyle="Tertiary" label="QR code" />
            </div>
          </Case>
        </Section>

        <Section name="ButtonLink">
          <Case label="Libellé court"><LibappButtonLink label="Voir le détail" statusIcon="Right" iconType="arrow" icon={icon} /></Case>
          <Case label="Chevrons à gauche et à droite (4 px)"><div className="flex flex-col items-start gap-2"><LibappButtonLink label="Chevron à gauche" statusIcon="Left" iconType="arrow" icon={<AppIcon name="chevron-down" size={16} className="rotate-90" />} /><LibappButtonLink label="Chevron à droite" statusIcon="Right" iconType="arrow" icon={icon} /><LibappButton variant="tertiary" iconType="arrow" iconPosition="right" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />}>Tertiaire chevron</LibappButton></div></Case>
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
          <Case label="Identifiant — libellé accessible sans répétition">
            <LibappTitle title="Quel est votre identifiant ?" size="H1" className="mb-6" />
            <LibappInput label="Quel est votre identifiant ?" labelPresentation="hidden" inputMode="numeric" value="" onChange={noop} placeholder="" />
          </Case>
          <Case label="Avec info-bulle (toucher ou clavier)">
            <LibappInput label="Montant du projet" value="" onChange={noop} infoText="Indiquez le coût total du projet, hors frais de notaire." />
          </Case>
          {inputs.map((i) => (
            <Case key={i.label} label={i.label}>
              <LibappInput label="Libellé" value={i.value} onChange={noop} placeholder="Texte d'exemple" inputStyle={i.style} state={i.state} {...i.extra} />
            </Case>
          ))}
          {(["Quantity", "Password", "Inputs transfert", "Inputs price"] as const).map((style) => (
            <Case key={`error-${style}`} label={`${style} / bulle d’erreur`}>
              <LibappInput label="Libellé" value="" onChange={noop} inputStyle={style} state="Error" errorMessage="Merci de vérifier votre saisie" />
            </Case>
          ))}
        </Section>

        <Section name="Searchbar">
          <div className="grid w-full min-w-0 max-w-[840px] grid-cols-1 gap-6 md:grid-cols-2" data-testid="searchbar-versions">
            {([
              { name: "Header rouge — sans contour", context: "header" as const, dark: true },
              { name: "Fond blanc — avec contour", context: "standalone" as const, dark: false },
            ]).map((version) => (
              <figure key={version.context} className="m-0 flex min-w-0 flex-col gap-2">
                <figcaption className="text-[13px] font-semibold text-[var(--color-text-primary)]">{version.name}</figcaption>
                <div className={`flex min-w-0 flex-col gap-4 rounded-[4px] p-4 shadow-[var(--shadow-elevated)] ${version.dark ? "bg-[var(--color-bg-brand-default)]" : "bg-[var(--color-bg-surface)]"}`}>
                  <LibappSearchbar context={version.context} value="" onChange={noop} placeholder="Rechercher une opération" {...(version.dark ? { label: "Recherche" } : {})} />
                  <LibappSearchbar context={version.context} value="virement" onChange={noop} placeholder="Rechercher une opération" {...(version.dark ? { label: "Recherche" } : {})} />
                </div>
              </figure>
            ))}
          </div>
          <Case label="Titre et aide facultatifs">
            <LibappSearchbar label="Recherche d’opérations" value="" onChange={noop} infoText="Recherchez par libellé, montant ou nom du bénéficiaire." />
          </Case>
          <Case label="Erreur">
            <LibappSearchbar value="" onChange={noop} placeholder="Rechercher une opération" state="error" errorMessage="Aucun résultat" />
          </Case>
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
          {[0, 3, 6].map((n) => <Case key={n} status="next" label={`${n} chiffre(s) saisi(s)`}><LibappSecretcode filledCount={n} onDelete={noop} /></Case>)}
          <Case status="next" label="Erreur — saisie incomplète"><LibappSecretcode filledCount={3} onDelete={noop} state="error" errorMessage="Saisissez les 6 chiffres de votre code secret." /></Case>
          <Case status="next" label="Erreur — code incorrect"><LibappSecretcode filledCount={6} onDelete={noop} state="error" errorMessage="Le code secret saisi est incorrect. Il vous reste 2 tentatives." /></Case>
          <Case status="next" label="Démo interactive (code 123456)"><SecretcodeDemo /></Case>
        </Section>

        <Section name="Tabs">
          <Case label="Noir, 2 rubriques (trait rouge)" fullWidth><LibappTabs color="black" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Opérations" }, { id: "budget", label: "À venir" }]} /></Case>
          <Case label="Noir, 4 rubriques" fullWidth><LibappTabs color="black" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Comptes" }, { id: "budget", label: "Emprunter" }, { id: "e", label: "Épargner" }, { id: "a", label: "Assurer" }]} /></Case>
          <Case label="Blanc, 2 rubriques (trait blanc)" dark fullWidth><div className="pt-4 pb-12"><LibappTabs color="white" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Opérations" }, { id: "budget", label: "À venir" }]} /></div></Case>
          <Case label="Blanc, 4 rubriques" dark fullWidth><div className="pt-4 pb-12"><LibappTabs color="white" activeTab={tab} onTabChange={setTab} tabs={[{ id: "comptes", label: "Comptes" }, { id: "budget", label: "Emprunter" }, { id: "e", label: "Épargner" }, { id: "a", label: "Assurer" }]} /></div></Case>
        </Section>

        <Section name="Tabbar">
          {tabIds.map((t) => (
            <Case key={t} label={`Onglet ${t} sélectionné`} fullWidth><LibappTabbar activeTab={t} onTabChange={noop} className="!static" /></Case>
          ))}
          <Case label="Avec pastille" fullWidth><LibappTabbar activeTab="accueil" onTabChange={noop} badges={{ menu: true }} className="!static" /></Case>
          <Case label="SG IA, conversation en cours" fullWidth><LibappTabbar activeTab="accueil" onTabChange={noop} assistantConversation className="!static" /></Case>
        </Section>

        <Section name="Header">
          {headers.map((h) => (
            <Case key={h} label={h === "preconnection" ? "Pré-connexion — Jauge" : h} fullWidth>
              <LibappHeader variant={h} title="Titre" activeTab="Comptes" onTabChange={noop} onBack={noop} onSearch={noop} onMore={noop} onContact={noop} onNotifications={noop} onLogout={noop} className="!static" />
            </Case>
          ))}
          <Case label="home-tabs — rétracté" fullWidth>
            <LibappHeader variant="home-tabs" collapsed activeTab="Comptes" onTabChange={noop} onContact={noop} onNotifications={noop} onLogout={noop} className="!static" />
          </Case>
        </Section>

        <Section name="Title">
          <Case label="H1"><LibappTitle title="Titre H1" size="H1" /></Case>
          <Case label="H2 avec menu"><LibappTitle title="Titre H2" size="H2" onDotsClick={noop} /></Case>
        </Section>

        <Section name="Tile">
          <Case label="SoBot — pictogramme sans fond (Contact)"><LibappTile type="SoBot" visualVariant="plain" title="Posez-moi une question" leadingIcon={<AvenirIcon name="contact-assistant" />} onClick={noop} /></Case>
          <Case label="CompteDetail — visuel à gauche et montant reçu"><LibappTile type="CompteDetail" title="VIR INST RE 671670720367" subtitle="De : Domas Bertrand" amount="400,00 €" amountTone="positive" leadingIcon={<AvenirIcon name="direct-debit" />} /></Case>
          <Case label="Simple — 54 px"><LibappTile type="Simple" title="Informations légales" onClick={noop} /></Case>
          {tiles.filter((t) => t !== "CompteDetail").map((t) => (
            <Case key={t} label={t}><LibappTile type={t} title="Compte courant" subtitle="N° 0123456789" amount="1 250,00 €" avatarInitials="JD" onClick={noop} /></Case>
          ))}
        </Section>

        <Section name="GroupTile">
          <Case label="Profil — pictogrammes sans fond">
            <LibappGroupTile aria-label="Profil" visualVariant="plain" showText={false} items={[
              { title: "Coordonnées", visual: <AppIcon name="home" size={24} />, onClick: noop },
              { title: "Identité", visual: <AppIcon name="user" size={24} />, onClick: noop },
              { title: "Résidence fiscale", visual: <AppIcon name="home-euro" size={24} />, onClick: noop },
            ]} />
          </Case>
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

        <Section name="ProfileCard">
          <Case label="Profil du Menu">
            <LibappProfileCard name="Camille Rosaline" subtitle="Coordonnées • Identité • Résidence" lastConnection="12/10/2026 à 16h56" onClick={noop} />
          </Case>
        </Section>

        <Section name="Widget">
          <Case label="Compte + carte à débit différé"><LibappWidget type="Compte" title="Comptes courants" onDotsClick={noop} account={{ label: "Compte courant", number: "N° 0123456789", amount: "1 250,00 €" }} cards={[{ label: "Visa Premier", number: "•••• 1234", amount: "-120,00 €", cardType: "Visa Premier", tag: "Débit différé" }]} /></Case>
          <Case label="Compte + carte à débit immédiat"><LibappWidget type="Compte" title="Comptes courants" onDotsClick={noop} account={{ label: "Compte Commun", number: "N° ****5643", amount: "1 895,98 €" }} cards={[{ label: "CB Visa", number: "N° ****9843", cardType: "Visa", variant: "immediate", onClick: noop }]} /></Case>
          <Case label="Epargne"><LibappWidget type="Epargne" title="Épargne" account={{ label: "Livret A", number: "N° 98765", amount: "5 400,00 €" }} /></Case>
          <Case label="Credit"><LibappWidget type="Credit" title="Crédits" account={{ label: "Prêt immobilier", number: "N° 4567" }} /></Case>
          {(["Assurance", "Carbo", "Bourse", "Banxup", "Synoe", "Mandats", "Patrimoine"] as const).map((t) => (
            <Case key={t} label={t}><LibappWidget type={t} title={t} service={{ label: t, description: "Description du service", visual: <AppIcon name="shield" />, onClick: noop }} /></Case>
          ))}
          <Case label="Cashback"><LibappWidget type="Cashback" title="Cashback" cashback={{ amount: "12,40 €", pending: "3,10 € en attente", ctaLabel: "Mes offres", onCta: noop }} /></Case>
          <Case label="Wero"><LibappWidget type="Wero" title="Paiement mobile" onDotsClick={noop} service={{ label: "Accéder au service", onClick: noop }} actions={[{ label: "Demander", icon: <AppIcon name="arrow-down" size={32} />, onClick: noop }, { label: "QR code", icon: <AppIcon name="qr-code-scan" size={32} />, onClick: noop }, { label: "Envoyer", icon: <AppIcon name="arrow-up" size={32} />, primary: true, onClick: noop }]} /></Case>
        </Section>

        <Section name="CBDetail">
          {cardTypes.map((c) => <Case key={c} label={c}><LibappCBDetail lastFourDigits="1234" holderName="JEAN DUPONT" cardType={c} network={c.includes("Mastercard") ? "Mastercard" : "VISA"} onChangeCard={noop} onAddOption={noop} /></Case>)}
        </Section>

        <Section name="AmountTile">
          <Case label="details"><LibappAmountTile type="details" title="Budget" amount="850 €" subtitle="Ce mois-ci" detailsIntro="Comprend :" detailsList={["Loyer", "Courses"]} actionLabel="Détails" onAction={noop} /></Case>
          <Case label="progress"><LibappAmountTile type="progress" title="Objectif" amount="2 000 €" subtitle="Épargne" progressValue={60} progressLabel="60 %" /></Case>
        </Section>

        <Section name="OptionCard">
          <Case label="Non souscrit, titre sur deux lignes"><LibappOptionCard imageSrc={reviveVisual.url} title="Assurance moyens de paiement et achats en ligne" status="Non souscrit" showInfo onInfoClick={noop} onAction={noop} /></Case>
          <Case label="Actif"><LibappOptionCard imageSrc={reviveVisual.url} title="Assurance moyens de paiement" status="Actif" onAction={noop} /></Case>
        </Section>

        <Section name="Quickaccess">
          <Case label="Secondary, seul style — rond 56, picto 32, texte 16">
            <div className="flex flex-wrap gap-4">
              <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" size={32} />} onClick={noop} />
              <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" size={32} />} onClick={noop} />
            </div>
          </Case>
        </Section>

        <Section name="ReviveHome">
          <Case label="Alerting — modèle unique" status="next"><LibappReviveHome date="3 décembre 2026" info="Compte N°0385 76543 7632" title="Vous avez reçu un virement instantané" onDismiss={noop} /></Case>
        </Section>

        <Section name="ReviveHomeOffers">
          <Case status="next" label="Bandeau (banner) avec croix" fullWidth><div className="bg-[var(--color-bg-default)] py-6"><LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" onAction={noop} onDismiss={noop} /></div></Case>
          <Case status="next" label="Bandeau (banner) sans croix" fullWidth><div className="bg-[var(--color-bg-default)] py-6"><LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" onAction={noop} /></div></Case>
          <Case status="next" label="Bandeau (banner) sur petit écran, 320 px"><div className="w-[320px]"><LibappReviveHomeOffers onAction={noop} onDismiss={noop} /></div></Case>
          <Case status="next" label="Carte (offer) dans les marges" fullWidth><div className="bg-[var(--color-bg-default)] p-4"><LibappReviveHomeOffers variant="offer" onAction={noop} /></div></Case>
        </Section>

        <Section name="Revive">
          <Case status="next" label="A — visuel, titre, sous-titre, bouton"><LibappRevive visualSrc={reviveVisual.url} title="Bénéficiez de -25% HT sur votre cotisation" highlight="Bénéficiez de -25%" subtitle="Du 01/02 au 28/02 2025 inclus" cta="Découvrir" onAction={noop} onDismiss={noop} /></Case>
          <Case status="next" label="B — visuel, tag, titre, sous-titre"><LibappRevive visualSrc={reviveVisual.url} tag="Nouveau" title="SG fait fondre l’auto, profitez-en !" subtitle="Offre jusqu’au 31 mars" onDismiss={noop} /></Case>
          <Case status="next" label="C — tag, titre, mention légale"><LibappRevive tag="Assurance" title="Protégez votre famille" legal="Offre soumise à conditions, voir modalités en agence ou sur le site." onDismiss={noop} /></Case>
          <Case status="next" label="Connexion — pleine largeur, sans croix"><div className="px-4"><LibappRevive placement="connexion" visualSrc={reviveVisual.url} title="Bénéficiez de -25% HT sur votre cotisation" highlight="-25%" subtitle="Du 01/02 au 28/02 2025 inclus" cta="Découvrir" /></div></Case>
          <Case status="next" label="Carte bancaire — pleine largeur, avec croix"><div className="px-4"><LibappRevive placement="carte" visualSrc={reviveVisual.url} title="Payez sans contact avec votre mobile" subtitle="Activez Apple Pay" cta="Activer" onDismiss={noop} /></div></Case>
        </Section>

        <Section name="Carousseldot">
          <Case label="Interactif (4 éléments)"><div className="bg-[var(--color-bg-surface)] p-2"><LibappCarousseldot totalItems={4} activeIndex={dot} onSelect={setDot} ariaLabel="Pagination" /></div></Case>
          <Case label="De 2 à 10 éléments, sur fond blanc"><div className="flex flex-col items-start bg-[var(--color-bg-surface)] p-2">{[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <LibappCarousseldot key={n} totalItems={n} activeIndex={0} onSelect={noop} ariaLabel={`Pagination ${n} éléments`} />)}</div></Case>
        </Section>

        <Section name="Jauge">
          {[0, 56, 100].map((v) => <Case key={v} label={`${v} %`}><LibappJauge value={v} amount="2 345,56 €" onToggleHidden={noop} /></Case>)}
          <Case label="Solde masqué"><LibappJauge value={56} amount="2 345,56 €" hidden onToggleHidden={noop} /></Case>
        </Section>

        <Section name="ProgressBar">
          {[0, 40, 100].map((v) => <Case key={v} label={`${v} %`}><LibappProgressBar value={v} label="Progression" showPercentage /></Case>)}
          <Case label="Libellé long"><LibappProgressBar value={60} label="Chargement de vos documents de souscription en cours" /></Case>
        </Section>

        <Section name="ProgressStep">
          <Case label="3 étapes, étape 1"><LibappProgressStep totalSteps={3} currentStep={1} stepTitle="Bénéficiaire" showTitleStep /></Case>
          <Case label="4 étapes, étape 2 à 50 %"><LibappProgressStep totalSteps={4} currentStep={2} currentStepProgress={50} stepTitle="Montant" showTitleStep /></Case>
          <Case label="5 étapes, dernière"><LibappProgressStep totalSteps={5} currentStep={5} stepTitle="Validation" showTitleStep /></Case>
        </Section>

        <Section name="MessageInfo">
          <Case label="Info — texte long"><LibappMessageInfo message="Ce nom vous sera rappelé lors de la validation de vos prochaines opérations, nous vous conseillons d'opter pour un nom que vous pourrez identifier facilement." /></Case>
          <Case label="Info — texte court"><LibappMessageInfo message="Votre RIB a bien été enregistré." /></Case>
          <Case label="Info — fermable"><LibappMessageInfo message="Ce nom vous sera rappelé lors de la validation de vos prochaines opérations." onDismiss={noop} /></Case>
          <Case label="Info — titre et liens intégrés"><LibappMessageInfo title="Rubriques déplacées" message="Découvrez où elles se trouvent désormais" onDismiss={noop} links={['Retrouver Wero', 'Retrouver Prélèvements', 'Contestation, réclamation, résiliation'].map(label => ({ label, onClick: noop }))} /></Case>
        </Section>

        <Section name="Tag">
          <Case label="highlight — mis en avant"><Tag variant="highlight" label="Découvrir" /></Case>
          <Case label="neutral — neutre"><Tag label="Débit différé" /></Case>
        </Section>

        <Section name="Tooltips">
          {positions.map((p) => <Case key={p} label={`Flèche ${p}`} status="next"><div className="p-4"><Tooltips title="Le titre peut passer sur deux lignes" description="Un texte d’accompagnement qui peut passer sur deux lignes" step={1} totalSteps={3} ctaLabel="Suivant" position={p} onNext={noop} onClose={noop} /></div></Case>)}
          {positions.map((p) => <Case key={`offset-${p}`} label={`Flèche ${p} décalée`} status="next"><div className="p-4"><Tooltips title="Retrouvez vos prélèvements ici" position={p} arrowOffset={85} ctaLabel="Fermer" onNext={noop} onClose={noop} /></div></Case>)}
          <Case label="Dernière étape : « Terminer »" status="next"><div className="p-4"><Tooltips title="Wero dans virements" step={3} totalSteps={3} position="Top" onNext={noop} onClose={noop} /></div></Case>
          <Case label="Localisation Wero — sans description" status="next"><div className="p-4"><Tooltips title="Wero sur votre accueil" step={1} totalSteps={2} onNext={noop} onClose={noop} /></div></Case>
          <Case label="Voile et cible interactive" status="next" fullWidth><TooltipSpotlightDemo /></Case>
          <Case label="Voile et deux cibles distinctes" status="next" fullWidth><TooltipSpotlightDemo multiple /></Case>
          <Case label="Voile et cadre unique pour deux cibles" status="next" fullWidth><TooltipSpotlightDemo multiple spotlightMode="grouped" /></Case>
        </Section>

        <Section name="Toaster">
          {toasts.map((t) => <Case key={t} label={t} fullWidth><ToasterDemo status={t} /></Case>)}
        </Section>

        <Section name="Modal">
          <Case label="Fenêtre ouverte" fullWidth><ModalDemo /></Case>
        </Section>

        <Section name="AppTour">
          <Case label="Visite guidée ouverte" fullWidth><AppTourDemo /></Case>
        </Section>

        <Section name="Drawer">
          <Case label="Panneau bas ouvert" fullWidth><DrawerDemo /></Case>
        </Section>
      </main>
    </div>

    </FilterCtx.Provider>
    </ViewCtx.Provider>
  );
}
