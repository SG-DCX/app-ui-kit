import { createFileRoute, Link } from "@tanstack/react-router";
import { LibappButton } from "@/components/ui/LibappButton";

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
        <div className="flex flex-col gap-3">
          <LibappButton variant="primary">Bouton principal</LibappButton>
          <LibappButton variant="secondary">Bouton secondaire</LibappButton>
        </div>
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
