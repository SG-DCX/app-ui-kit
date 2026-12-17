import { createFileRoute, Link } from "@tanstack/react-router";
import { AppIcon, type AppIconName } from "@/components/icons/AppIcon";

export const Route = createFileRoute("/kit-ui-app")({
  head: () => ({
    meta: [
      { title: "Kit UI App — Notice, icônes et composants" },
      { name: "description", content: "Accédez à la notice d’utilisation, aux pictogrammes officiels et au catalogue des composants LibApp." },
      { property: "og:title", content: "Kit UI App — Notice, icônes et composants" },
      { property: "og:description", content: "Toutes les ressources pour utiliser et vérifier le design system LibApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: KitUiApp,
});

const resources: ReadonlyArray<{
  to: "/notice" | "/icones" | "/composants";
  icon: AppIconName;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
}> = [
  {
    to: "/notice",
    icon: "file",
    eyebrow: "Bien commencer",
    title: "Notice d’utilisation",
    description: "Le contenu du kit, les règles DCX et la marche à suivre pour démarrer un projet.",
    action: "Lire la notice",
  },
  {
    to: "/icones",
    icon: "edit-note",
    eyebrow: "Iconographie",
    title: "Icônes App",
    description: "Les pictogrammes officiels, leurs noms, leurs cinq tailles et leurs zones utiles.",
    action: "Voir les icônes",
  },
  {
    to: "/composants",
    icon: "selection-add",
    eyebrow: "Bibliothèque",
    title: "Composants",
    description: "Tous les composants LibApp avec leurs variantes, leurs états et leurs statuts.",
    action: "Ouvrir le catalogue",
  },
];

function KitUiApp() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-default)] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
      <header className="mx-auto flex w-full max-w-[1180px] items-center gap-3 px-6 py-6 lg:px-10 lg:py-8">
        <span aria-hidden="true" className="h-9 w-1 rounded-full bg-[var(--color-bg-brand-default)]" />
        <div>
          <p className="m-0 font-[family-name:var(--font-heading)] text-[15px] font-bold tracking-[0.08em]">APP UI KIT</p>
          <p className="m-0 mt-0.5 text-[13px] text-[var(--color-text-secondary)]">Société Générale · DS App</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] px-6 pb-16 lg:px-10">
        <Link to="/" className="inline-flex min-h-6 items-center rounded-[4px] text-[14px] font-semibold text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)]">
          ← Accueil
        </Link>

        <section aria-labelledby="kit-title" className="max-w-[760px] pb-10 pt-8 lg:pb-12 lg:pt-12">
          <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-brand-default)]">Kit UI App</p>
          <h1 id="kit-title" className="m-0 font-[family-name:var(--font-heading)] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-[46px]">
            Les ressources pour construire l’app.
          </h1>
          <p className="m-0 mt-5 max-w-[650px] text-[17px] leading-7 text-[var(--color-text-secondary)]">
            Consultez les règles d’usage, trouvez le bon pictogramme et vérifiez chaque composant avant de l’intégrer.
          </p>
        </section>

        <nav aria-label="Ressources du Kit UI App" className="grid gap-5 md:grid-cols-3">
          {resources.map((resource, index) => (
            <Link
              key={resource.to}
              to={resource.to}
              aria-label={`${resource.action} — ${resource.title}`}
              className="group flex min-h-[300px] flex-col rounded-[20px] bg-[var(--color-bg-surface)] p-6 no-underline shadow-[var(--shadow-elevated)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)] motion-reduce:transition-none motion-reduce:hover:transform-none sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-[var(--color-bg-brand-light)] text-[var(--color-icon-brand-default)]">
                  <AppIcon name={resource.icon} size={32} />
                </span>
                <span className="font-[family-name:var(--font-heading)] text-[13px] font-semibold text-[var(--color-text-tertiary)]">0{index + 1}</span>
              </div>
              <p className="m-0 mt-7 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-brand-default)]">{resource.eyebrow}</p>
              <h2 className="m-0 mt-2 font-[family-name:var(--font-heading)] text-[23px] font-bold leading-7 text-[var(--color-text-primary)]">{resource.title}</h2>
              <p className="m-0 mt-3 text-[15px] leading-6 text-[var(--color-text-secondary)]">{resource.description}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[14px] font-semibold text-[var(--color-text-brand-default)]">
                {resource.action}
                <AppIcon name="chevron-down" size={16} className="-rotate-90 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
