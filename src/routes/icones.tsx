import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppIcon, appIconNames, APP_ICON_SIZES, APP_ICON_SPEC, type AppIconSize } from "@/components/icons/AppIcon";
import { LibappButton } from "@/components/ui/LibappButton";

export const Route = createFileRoute("/icones")({
  head: () => ({
    meta: [
      { title: "Bibliothèque d’icônes App | App-UI-kit" },
      { name: "description", content: "Les pictogrammes officiels et le logo Wero en 5 tailles (16 à 64 px), avec marges intérieures et épaisseurs de trait." },
      { property: "og:title", content: "Bibliothèque d’icônes App | App-UI-kit" },
      { property: "og:description", content: "Les pictogrammes officiels et le logo Wero en 5 tailles (16 à 64 px), avec marges intérieures et épaisseurs de trait." },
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
    <div className="min-h-screen bg-[var(--color-bg-default)] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
      <header className="mx-auto flex w-full max-w-[1180px] items-center gap-3 px-6 py-6 lg:px-10 lg:py-8">
        <span aria-hidden="true" className="h-9 w-1 bg-[var(--color-bg-brand-default)]" />
        <div><p className="m-0 font-[family-name:var(--font-heading)] text-[15px] font-bold">APP UI KIT</p><p className="m-0 mt-0.5 text-[13px] text-[var(--color-text-secondary)]">Société Générale · DS App</p></div>
      </header>
      <main className="mx-auto w-full max-w-[1180px] px-6 pb-16 lg:px-10">
        <Link to="/kit-ui-app" className="inline-flex min-h-6 items-center text-sm font-semibold text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)]">← Kit UI App</Link>
        <h1 className="m-0 pt-10 font-[family-name:var(--font-heading)] text-[34px] font-bold leading-tight">Icônes App</h1>
        <p className="mt-4 max-w-[760px] text-base leading-7 text-[var(--color-text-secondary)]">
          {names.length} pictogrammes vectoriels extraits de la planche officielle. Le nom affiché est celui de la propriété <code>name</code>.
        </p>
        <div className="mt-8 border-y border-[var(--color-border-tertiary)] py-6">
        <div role="group" aria-label="Taille" className="flex flex-wrap gap-2">
          {APP_ICON_SIZES.map((s) => (
            <LibappButton key={s} size="sm" variant={size === s ? "primary" : "secondary"} aria-pressed={size === s} onClick={() => setSize(s)}>{s} px</LibappButton>
          ))}
        </div>
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>Marge intérieure {String(pad).replace(".", ",")} px · trait {String(APP_ICON_SPEC[size].stroke).replace(".", ",")} px</p>
        <label className="mt-2 flex items-center gap-2 text-[14px]"><input type="checkbox" checked={zone} onChange={(e) => setZone(e.target.checked)} /> Afficher la zone utile</label>
        </div>
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
          {names.map((name) => (
            <li key={name} className="flex min-h-[140px] min-w-0 flex-col items-center justify-center gap-4 rounded-lg p-4 text-center" style={{ background: "var(--color-bg-surface)", color: "var(--color-icon-primary)" }}>
              <span className="relative inline-block" style={{ width: size, height: size }}>
                <AppIcon name={name} size={size} />
                {zone && <span aria-hidden="true" className="pointer-events-none absolute" style={{ inset: pad, outline: "1px solid var(--color-border-brand-default)" }} />}
              </span>
              <code className="w-full break-words text-[12px] leading-5" style={{ color: "var(--color-text-secondary)" }}>{name}</code>
            </li>
          ))}
        </ul>
        <Link to="/kit-ui-app" className="mt-6 block text-center text-[14px] font-semibold" style={{ color: "var(--color-text-brand-default)" }}>Retour au Kit UI App</Link>
      </main>
    </div>
  );
}
