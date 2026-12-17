import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { MAQUETTE_GROUPS } from "@/components/screens/maquette-pages";

export const Route = createFileRoute("/maquettes/")({
  head: () => ({ meta: [
    { title: "Proto de l’app — Écrans et parcours | App UI Kit" },
    { name: "description", content: "Le prototype de référence : écrans natifs LibApp, parcours et webviews relevant du design system Avenir web." },
    { property: "og:title", content: "Proto de l’app — Écrans et parcours | App UI Kit" },
    { property: "og:description", content: "Explorez l’application de référence, ses écrans natifs et ses parcours webview Avenir web." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Maquettes,
});

function Maquettes() {
  return (
    <MobileFrame>
      <div className="p-4">
        <Link to="/" className="mb-3 block text-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>← Accueil</Link>
        <LibappTitle title="Proto de l’app" size="H1" />
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>La référence de l’application, ses écrans et ses parcours. Les zones en pointillés orange portent l’étiquette « Manquant » : aucun composant du kit ne correspond.</p>
        <div className="mt-6 flex flex-col gap-8">
          {MAQUETTE_GROUPS.map((group) => (
            <section key={group.id} aria-label={group.title}>
              <LibappTitle title={group.title} size="H2" />
              <p className="mt-2 text-[14px] text-[var(--color-text-secondary)]">{group.description}</p>
              <nav aria-label={group.title} className="mt-4 flex flex-col gap-2">
                {group.pages.map(([to, label]) => (
                  <Link key={to} to={to} className="rounded-[var(--tile-radius)] bg-[var(--color-bg-surface)] p-4 font-semibold text-[var(--color-text-primary)] shadow-[var(--tile-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]">{label}</Link>
                ))}
              </nav>
            </section>
          ))}
        </div>
      </div>
    </MobileFrame>
  );
}
