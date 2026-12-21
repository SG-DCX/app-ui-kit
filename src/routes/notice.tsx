import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/notice")({
  head: () => ({ meta: [{ title: "Notice d’usage | App-UI-kit" }, { name: "description", content: "Notice d’usage du kit LibApp pour les product designers." }, { property: "og:title", content: "Notice d’usage | App-UI-kit" }, { property: "og:description", content: "Kit LibApp Société Générale : composants et règles d’usage." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Notice,
});

function Notice() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-default)] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
      <header className="mx-auto flex w-full max-w-[1180px] items-center gap-3 px-6 py-6 lg:px-10 lg:py-8">
        <span aria-hidden="true" className="h-9 w-1 bg-[var(--color-bg-brand-default)]" />
        <div><p className="m-0 font-[family-name:var(--font-heading)] text-[15px] font-bold">APP UI KIT</p><p className="m-0 mt-0.5 text-[13px] text-[var(--color-text-secondary)]">Société Générale · DS App</p></div>
      </header>
      <main className="mx-auto w-full max-w-[1180px] px-6 pb-16 lg:px-10">
        <Link to="/kit-ui-app" className="inline-flex min-h-6 items-center text-sm font-semibold text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)]">← Kit UI App</Link>
        <div className="max-w-[760px] pb-10 pt-10">
          <p className="m-0 mb-4 text-sm font-semibold text-[var(--color-text-brand-default)]">NOTICE D’UTILISATION</p>
          <h1 className="m-0 font-[family-name:var(--font-heading)] text-[34px] font-bold leading-tight">Notice d’usage pour les product designers</h1>
        </div>
        <section aria-labelledby="kit-content" className="grid gap-6 border-t border-[var(--color-border-tertiary)] py-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          <h2 id="kit-content" className="m-0 font-[family-name:var(--font-heading)] text-xl font-semibold">Ce que contient le kit</h2>
          <ul className="m-0 flex list-disc flex-col gap-3 pl-5 text-base leading-7 text-[var(--color-text-secondary)]">
            <li>Les 32 composants LibApp de l’app mobile, avec leurs variantes et états.</li>
            <li>Les tokens de couleurs, typographies, rayons et ombres.</li>
            <li>Les 70 icônes officielles, les icônes de la barre de navigation et les illustrations de cartes.</li>
            <li>Les règles DCX, les règles mobiles et d’accessibilité RAAM 1.1, documentées pour les assistants IA.</li>
            <li>Des maquettes DCX recréées avec le kit, où les manques sont signalés « Manquant ».</li>
          </ul>
        </section>
        <section aria-labelledby="kit-evolution" className="grid gap-6 border-t border-[var(--color-border-tertiary)] py-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          <h2 id="kit-evolution" className="m-0 font-[family-name:var(--font-heading)] text-xl font-semibold">Demander une évolution</h2>
          <p className="m-0 text-base leading-7 text-[var(--color-text-secondary)]">Ne modifiez pas ce kit directement : écrivez à Melissa Azria (Goube) pour toute demande d’évolution (nouveau composant, variante, token ou règle).</p>
        </section>
        <section aria-labelledby="kit-start" className="grid gap-6 border-t border-[var(--color-border-tertiary)] py-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          <h2 id="kit-start" className="m-0 font-[family-name:var(--font-heading)] text-xl font-semibold">Démarrer un projet</h2>
          <p className="m-0 text-base leading-7 text-[var(--color-text-secondary)]">Faites un remix de ce projet : une copie indépendante que vous pouvez modifier sans toucher à cette source. Dans le menu « ⋯ » du projet (barre latérale ou tableau de bord), choisissez « Remix », ou depuis l’éditeur : nom du projet → Settings → General → « Remix project ».</p>
        </section>
      </main>
    </div>
  );
}
