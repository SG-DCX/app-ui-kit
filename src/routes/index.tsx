import { createFileRoute, Link } from "@tanstack/react-router";
import maquette from "@/assets/notice/maquette-accueil-kit.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "App-UI-kit — DS App Société Générale" }, { name: "description", content: "Kit des 32 composants LibApp Société Générale." }, { property: "og:title", content: "App-UI-kit — DS App Société Générale" }, { property: "og:description", content: "Kit LibApp Société Générale : composants et règles d’usage." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-default)" }}>
      <main className="mx-auto min-h-screen max-w-[390px] p-6 shadow-lg" style={{ background: "var(--color-bg-default)" }}>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>App-UI-kit</h1>
        <p className="mt-2 mb-4" style={{ fontFamily: "var(--font-body)" }}>
          Kit LibApp Société Générale : 32 composants prêts dans src/components/ui.
        </p>
        <img src={maquette.url} alt="Accueil de l’app assemblé avec le kit" width={390} height={844} className="mb-4 h-[200px] w-full rounded-xl object-cover object-top" style={{ boxShadow: "var(--shadow-elevated)" }} />
        <Link to="/notice" className="block rounded-xl p-4 font-semibold" style={{ background: "var(--color-bg-brand-light)" }}>Notice d’usage pour les product designers →</Link>
        <h2 className="mt-5 mb-2 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>Ressources du kit</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/maquettes" className="rounded-xl px-4 py-3 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Maquettes DCX recréées (8 écrans)</Link>
          <Link to="/composants" className="rounded-xl px-4 py-3 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Catalogue visuel des composants et de leurs états</Link>
          <Link to="/icones" className="rounded-xl px-4 py-3 font-semibold" style={{ background: "var(--color-bg-surface)" }}>Bibliothèque d’icônes App (70 pictogrammes)</Link>
        </nav>
      </main>
    </div>
  );
}
