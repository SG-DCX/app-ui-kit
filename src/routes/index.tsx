import { createFileRoute, Link } from "@tanstack/react-router";
import maquette from "@/assets/notice/maquette-accueil-kit.png.asset.json";
import { PROTO_ENTRY } from "@/components/screens/maquette-pages";
import { AppIcon } from "@/components/icons/AppIcon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "App UI Kit — Prototype et ressources LibApp" },
      { name: "description", content: "Explorez le prototype de l’application LibApp ou accédez à la notice, aux icônes et aux composants du Kit UI App." },
      { property: "og:title", content: "App UI Kit — Prototype et ressources LibApp" },
      { property: "og:description", content: "Deux espaces pour découvrir l’application de référence et son Kit UI App." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Arrow() {
  return <AppIcon name="chevron-down" size={16} className="-rotate-90 text-[var(--color-icon-primary)] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />;
}

function Index() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-default)] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-6 lg:px-12 lg:py-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-9 w-1 rounded-full bg-[var(--color-bg-brand-default)]" />
          <div>
            <p className="m-0 font-[family-name:var(--font-heading)] text-[15px] font-bold tracking-[0.08em]">APP UI KIT</p>
            <p className="m-0 mt-0.5 text-[13px] text-[var(--color-text-secondary)]">Société Générale · DS App</p>
          </div>
        </div>
        <Link to="/maquettes" aria-label="Ouvrir les pages masquées" title="Pages masquées" className="rounded-full bg-[var(--color-bg-surface)] px-4 py-2 text-[13px] font-semibold text-[var(--color-text-secondary)] shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-4">
          Espace de conception
        </Link>
      </header>

      <main className="mx-auto w-full max-w-[1240px] px-6 pb-12 lg:px-12 lg:pb-16">
        <section aria-labelledby="home-title" className="max-w-[790px] pb-9 pt-5 lg:pb-12 lg:pt-10">
          <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-brand-default)]">Prototype · Design system</p>
          <h1 id="home-title" className="m-0 max-w-[760px] font-[family-name:var(--font-heading)] text-[36px] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[48px] lg:text-[56px]">
            L’app et son kit UI.<br />Un seul point d’entrée.
          </h1>
          <p className="m-0 mt-5 max-w-[650px] text-[17px] leading-7 text-[var(--color-text-secondary)] sm:text-[18px]">
            Naviguez dans l’application de référence ou retrouvez tous les outils pour concevoir des écrans cohérents.
          </p>
        </section>

        <nav aria-label="Choisir un espace" className="grid gap-6 md:grid-cols-2">
          <Link
            to={PROTO_ENTRY}
            aria-label="Explorer le Proto de l’app"
            className="group flex min-h-[510px] flex-col overflow-hidden rounded-[24px] bg-[var(--color-bg-surface)] no-underline shadow-[var(--shadow-elevated)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          >
            <div className="p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-brand-default)]">01 · Application</span>
                <AppIcon name="home" size={24} className="text-[var(--color-icon-primary)]" />
              </div>
              <h2 className="m-0 mt-5 font-[family-name:var(--font-heading)] text-[28px] font-bold tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[32px]">Proto de l’app</h2>
              <p className="m-0 mt-3 max-w-[430px] text-[16px] leading-6 text-[var(--color-text-secondary)]">
                La référence de l’application actuelle, ses écrans et les parcours que vous créez.
              </p>
              <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0 text-[14px] text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Accueil, comptes et virements</li>
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Parcours et navigation</li>
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Jauge, menu et profil</li>
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--color-text-brand-default)]">
                Explorer le prototype <Arrow />
              </span>
            </div>

            <div aria-hidden="true" className="relative mt-auto h-[220px] overflow-hidden bg-[var(--color-bg-brand-light)]">
              <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-[var(--color-bg-brand-default)] opacity-10" />
              <div className="absolute -left-16 bottom-0 h-36 w-36 rounded-full bg-[var(--color-bg-surface)] opacity-70" />
              <img
                src={maquette.url}
                alt=""
                width={390}
                height={844}
                className="absolute -bottom-20 left-1/2 h-[300px] w-[190px] -translate-x-1/2 rounded-t-[22px] border-x-4 border-t-4 border-[var(--color-border-primary)] object-cover object-top shadow-[var(--shadow-elevated)]"
              />
            </div>
          </Link>

          <Link
            to="/kit-ui-app"
            aria-label="Ouvrir le Kit UI App"
            className="group flex min-h-[510px] flex-col overflow-hidden rounded-[24px] bg-[var(--color-bg-surface)] no-underline shadow-[var(--shadow-elevated)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-brand-default)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          >
            <div className="p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-brand-default)]">02 · Ressources</span>
                <AppIcon name="selection-add" size={24} className="text-[var(--color-icon-primary)]" />
              </div>
              <h2 className="m-0 mt-5 font-[family-name:var(--font-heading)] text-[28px] font-bold tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[32px]">Kit UI App</h2>
              <p className="m-0 mt-3 max-w-[430px] text-[16px] leading-6 text-[var(--color-text-secondary)]">
                Toutes les ressources pour comprendre, utiliser et vérifier le design system LibApp.
              </p>
              <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0 text-[14px] text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Notice et règles d’utilisation</li>
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Pictogrammes officiels</li>
                <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg-brand-default)]" />Composants, variantes et états</li>
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--color-text-brand-default)]">
                Ouvrir le Kit UI App <Arrow />
              </span>
            </div>

            <div aria-hidden="true" className="relative mt-auto flex h-[220px] items-center justify-center overflow-hidden bg-[var(--color-bg-brand-light)] px-5">
              <div className="absolute -bottom-20 -right-10 h-52 w-52 rounded-full bg-[var(--color-bg-brand-default)] opacity-10" />
              <div className="relative grid w-full max-w-[380px] grid-cols-3 gap-3">
                {([
                  ["file", "Notice"],
                  ["edit-note", "Icônes"],
                  ["selection-add", "Composants"],
                ] as const).map(([icon, label]) => (
                  <div key={label} className="flex min-w-0 flex-col items-center rounded-[16px] bg-[var(--color-bg-surface)] px-2 py-5 shadow-[var(--shadow-elevated)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-bg-brand-light)] text-[var(--color-icon-primary)]">
                      <AppIcon name={icon} size={24} />
                    </span>
                    <span className="mt-3 text-[12px] font-semibold text-[var(--color-text-primary)] sm:text-[13px]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        </nav>

        <p className="m-0 mt-8 text-center text-[13px] text-[var(--color-text-secondary)]">
          Un référentiel partagé par les équipes produit, design et développement.
        </p>
      </main>
    </div>
  );
}
