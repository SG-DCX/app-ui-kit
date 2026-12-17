import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon, appIconNames, APP_ICON_SIZES, APP_ICON_SPEC, type AppIconSize } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappTitle } from "@/components/ui/LibappTitle";

export const Route = createFileRoute("/icones")({
  head: () => ({
    meta: [
      { title: "Bibliothèque d’icônes App | App-UI-kit" },
      { name: "description", content: "Les 70 pictogrammes officiels en 5 tailles (16 à 64 px), avec marges intérieures et épaisseurs de trait." },
      { property: "og:title", content: "Bibliothèque d’icônes App | App-UI-kit" },
      { property: "og:description", content: "Les 70 pictogrammes officiels en 5 tailles (16 à 64 px), avec marges intérieures et épaisseurs de trait." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: IconesPage,
});

const names = [...appIconNames].sort();

function IconesPage() {
  const [size, setSize] = useState<AppIconSize>(32);
  const [zone, setZone] = useState(false);
  const pad = APP_ICON_SPEC[size].padding;
  return (
    <MobileFrame>
      <main className="flex-1 p-4">
        <Link to="/kit-ui-app" className="mb-3 block text-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>← Kit UI App</Link>
        <LibappTitle title="Icônes App" size="H1" />
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}>
          {names.length} pictogrammes vectoriels extraits de la planche officielle. Le nom affiché est celui de la propriété <code>name</code>.
        </p>
        <div role="group" aria-label="Taille" className="mt-4 flex flex-wrap gap-2">
          {APP_ICON_SIZES.map((s) => (
            <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)} className="rounded-full px-3 py-1 text-[14px] font-semibold" style={{ background: size === s ? "var(--color-bg-brand-default)" : "var(--color-bg-brand-light)", color: size === s ? "var(--color-text-inverse)" : "var(--color-text-primary)" }}>{s} px</button>
          ))}
        </div>
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>Marge intérieure {String(pad).replace(".", ",")} px · trait {String(APP_ICON_SPEC[size].stroke).replace(".", ",")} px</p>
        <label className="mt-2 flex items-center gap-2 text-[14px]"><input type="checkbox" checked={zone} onChange={(e) => setZone(e.target.checked)} /> Afficher la zone utile</label>
        <ul className="m-0 mt-5 grid list-none grid-cols-3 gap-2 p-0">
          {names.map((name) => (
            <li key={name} className="flex min-w-0 flex-col items-center gap-2 rounded-lg p-3 text-center" style={{ background: "var(--color-bg-surface)", color: "var(--color-icon-primary)" }}>
              <span className="relative inline-block" style={{ width: size, height: size }}>
                <AppIcon name={name} size={size} />
                {zone && <span aria-hidden="true" className="pointer-events-none absolute" style={{ inset: pad, outline: "1px solid var(--color-border-brand-default)" }} />}
              </span>
              <code className="w-full break-words text-[10px] leading-tight" style={{ color: "var(--color-text-secondary)" }}>{name}</code>
            </li>
          ))}
        </ul>
        <Link to="/kit-ui-app" className="mt-6 block text-center text-[14px] font-semibold" style={{ color: "var(--color-text-brand-default)" }}>Retour au Kit UI App</Link>
      </main>
    </MobileFrame>
  );
}
