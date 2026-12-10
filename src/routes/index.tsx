import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "App-UI-kit — DS App Société Générale" }, { name: "description", content: "Kit des 33 composants LibApp Société Générale." }] }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-default)" }}>
      <main className="mx-auto min-h-screen max-w-[390px] p-6 shadow-lg" style={{ background: "var(--color-bg-default)" }}>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>App-UI-kit</h1>
        <p className="mt-2 mb-6" style={{ fontFamily: "var(--font-body)" }}>
          Kit LibApp Société Générale : 33 composants prêts dans src/components/ui.
        </p>
        <section aria-labelledby="notice" className="flex flex-col gap-3 rounded-xl p-4" style={{ background: "var(--color-bg-surface)", fontFamily: "var(--font-body)" }}>
          <h2 id="notice" className="m-0 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>Notice d’usage pour les product designers</h2>
          <h3 className="m-0 text-base font-semibold">Ce que contient le kit</h3>
          <ul className="m-0 flex list-disc flex-col gap-1 pl-5">
            <li>Les 33 composants LibApp de l’app mobile, avec leurs variantes et états.</li>
            <li>Les tokens de couleurs, typographies, rayons et ombres.</li>
            <li>Les 70 icônes officielles, les icônes de la barre de navigation et les illustrations de cartes.</li>
            <li>Les règles DCX, les règles mobiles et d’accessibilité RAAM 1.1, documentées pour les assistants IA.</li>
            <li>Des maquettes DCX recréées avec le kit, où les manques sont signalés « Manquant ».</li>
          </ul>
          <h3 className="m-0 text-base font-semibold">Demander une évolution</h3>
          <p className="m-0">Ne modifiez pas ce kit directement : écrivez à Melissa Goube pour toute demande d’évolution (nouveau composant, variante, token ou règle).</p>
          <h3 className="m-0 text-base font-semibold">Démarrer un projet</h3>
          <p className="m-0">Faites un remix de ce projet : une copie indépendante que vous pouvez modifier sans toucher à cette source. Dans le menu « ⋯ » du projet (barre latérale ou tableau de bord), choisissez « Remix », ou depuis l’éditeur : nom du projet → Settings → General → « Remix project ».</p>
        </section>
        <h2 className="mt-8 mb-3 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>Ressources du kit</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/maquettes" className="rounded-xl p-4 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Maquettes DCX recréées (8 écrans)</Link>
          <Link to="/composants" className="rounded-xl p-4 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Catalogue visuel des composants et de leurs états</Link>
          <Link to="/icones" className="rounded-xl p-4 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Bibliothèque d’icônes App (70 pictogrammes)</Link>
        </nav>
      </main>
    </div>
  );
}
