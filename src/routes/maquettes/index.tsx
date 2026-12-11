import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappTitle } from "@/components/ui/LibappTitle";

export const Route = createFileRoute("/maquettes/")({
  head: () => ({ meta: [{ title: "Maquettes DCX | App-UI-kit" }, { name: "description", content: "Écrans recréés depuis les maquettes avec le kit LibApp." }] }),
  component: Maquettes,
});

const PAGES = [
  ["/maquettes/accueil", "HP — Accès rapides, Wero activé"],
  ["/maquettes/jauge", "Jauge — solde masqué"],
  ["/maquettes/menu", "Menu"],
  ["/maquettes/compte", "Compte bancaire — Objectif à terme"],
  ["/maquettes/beneficiaire", "Virement — Ajout bénéficiaire (3 étapes)"],
  ["/maquettes/simulateur-projet", "Simulateur — Étape 1 Projet"],
  ["/maquettes/simulateur-charges", "Simulateur — Étape 18 Charges"],
  ["/maquettes/proposition", "Proposition de financement"],
  ["/maquettes/code-secret", "Changement code secret — saisie et erreurs"],
] as const;

function Maquettes() {
  return (
    <MobileFrame>
      <div className="p-4">
        <Link to="/" className="mb-3 block text-sm font-semibold" style={{ color: "var(--color-text-secondary)" }}>← Accueil du kit</Link>
        <LibappTitle title="Maquettes recréées" size="H1" />
        <p className="mt-2 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>Les zones en pointillés orange portent l'étiquette « Manquant » : aucun composant du kit ne correspond.</p>
        <nav className="mt-4 flex flex-col gap-2">
          {PAGES.map(([to, label]) => (
            <Link key={to} to={to} className="rounded-xl p-4 font-semibold" style={{ background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}>{label}</Link>
          ))}
        </nav>
      </div>
    </MobileFrame>
  );
}
