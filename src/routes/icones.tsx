import { createFileRoute, Link } from "@tanstack/react-router";
import { AppIcon, appIconNames } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappTitle } from "@/components/ui/LibappTitle";

export const Route = createFileRoute("/icones")({
  head: () => ({
    meta: [
      { title: "Bibliothèque d’icônes App | App-UI-kit" },
      { name: "description", content: "Les 70 pictogrammes officiels de la planche icones_app.pdf et leurs noms dans le kit." },
      { property: "og:title", content: "Bibliothèque d’icônes App | App-UI-kit" },
      { property: "og:description", content: "Les 70 pictogrammes officiels de la planche icones_app.pdf et leurs noms dans le kit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: IconesPage,
});

const names = [...appIconNames].sort();

function IconesPage() {
  return (
    <MobileFrame>
      <main className="flex-1 p-4">
        <Link to="/" className="mb-3 block text-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>← Accueil du kit</Link>
        <LibappTitle title="Icônes App" size="H1" />
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}>
          {names.length} pictogrammes vectoriels extraits de la planche officielle. Le nom affiché est celui de la propriété <code>name</code>.
        </p>
        <ul className="m-0 mt-5 grid list-none grid-cols-3 gap-2 p-0">
          {names.map((name) => (
            <li key={name} className="flex min-w-0 flex-col items-center gap-2 rounded-lg p-3 text-center" style={{ background: "var(--color-bg-surface)", color: "var(--color-icon-primary)" }}>
              <AppIcon name={name} size={34} />
              <code className="w-full break-words text-[10px] leading-tight" style={{ color: "var(--color-text-secondary)" }}>{name}</code>
            </li>
          ))}
        </ul>
        <Link to="/" className="mt-6 block text-center text-[14px] font-semibold" style={{ color: "var(--color-text-brand-default)" }}>Retour au kit</Link>
      </main>
    </MobileFrame>
  );
}
