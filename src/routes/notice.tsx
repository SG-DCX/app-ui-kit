import { createFileRoute, Link } from "@tanstack/react-router";
import maquette from "@/assets/notice/maquette-accueil-kit.png.asset.json";

export const Route = createFileRoute("/notice")({
  head: () => ({ meta: [{ title: "Notice d’usage | App-UI-kit" }, { name: "description", content: "Notice d’usage du kit LibApp pour les product designers." }] }),
  component: Notice,
});

function Notice() {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-default)" }}>
      <main className="mx-auto flex min-h-screen max-w-[390px] flex-col gap-4 p-6 shadow-lg" style={{ background: "var(--color-bg-default)" }}>
        <Link to="/" className="text-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>← Accueil du kit</Link>
        <h1 className="m-0 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>Notice d’usage pour les product designers</h1>
        <section aria-label="Notice" className="flex flex-col gap-3 rounded-xl p-4" style={{ background: "var(--color-bg-surface)", fontFamily: "var(--font-body)" }}>
                    <h3 className="m-0 text-base font-semibold">Ce que contient le kit</h3>
          <ul className="m-0 flex list-disc flex-col gap-1 pl-5">
            <li>Les 33 composants LibApp de l’app mobile, avec leurs variantes et états.</li>
            <li>Les tokens de couleurs, typographies, rayons et ombres.</li>
            <li>Les 70 icônes officielles, les icônes de la barre de navigation et les illustrations de cartes.</li>
            <li>Les règles DCX, les règles mobiles et d’accessibilité RAAM 1.1, documentées pour les assistants IA.</li>
            <li>Des maquettes DCX recréées avec le kit, où les manques sont signalés « Manquant ».</li>
          </ul>
          <figure className="m-0 flex flex-col gap-2">
            <img src={maquette.url} alt="Maquette de l’accueil de l’app recréée avec le kit : en-tête, notifications, offres, comptes avec carte, épargne et barre de navigation" width={390} height={844} loading="lazy" className="h-auto w-full rounded-xl" style={{ boxShadow: "var(--shadow-elevated)" }} />
            <figcaption className="text-sm" style={{ color: "var(--color-text-secondary)" }}>L’accueil de l’app entièrement assemblé avec les composants du kit.</figcaption>
          </figure>
          <h3 className="m-0 text-base font-semibold">Demander une évolution</h3>
          <p className="m-0">Ne modifiez pas ce kit directement : écrivez à Melissa Goube pour toute demande d’évolution (nouveau composant, variante, token ou règle).</p>
          <h3 className="m-0 text-base font-semibold">Démarrer un projet</h3>
          <p className="m-0">Faites un remix de ce projet : une copie indépendante que vous pouvez modifier sans toucher à cette source. Dans le menu « ⋯ » du projet (barre latérale ou tableau de bord), choisissez « Remix », ou depuis l’éditeur : nom du projet → Settings → General → « Remix project ».</p>
        </section>
      </main>
    </div>
  );
}
