import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";
import { LibappSearchbar } from "@/components/ui/LibappSearchbar";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";
import { LibappInput } from "@/components/ui/LibappInput";

describe("kit conforme RAAM 1.1", () => {
  it("ne désactive jamais un bouton", () => {
    render(<><LibappButton disabled>Valider</LibappButton><LibappButtonIcon disabled aria-label="Fermer" icon={null} /></>);
    expect(screen.getByRole("button", { name: "Valider" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeEnabled();
  });
  it("relie le libellé et l'erreur au champ", () => {
    render(<LibappInput label="Identifiant" value="" onChange={() => {}} state="Error" errorMessage="Identifiant inconnu" />);
    const field = screen.getByLabelText("Identifiant");
    expect(field).toHaveAccessibleDescription("Identifiant inconnu");
  });
  it("associe la bulle d’erreur de recherche au champ", () => {
    render(<LibappSearchbar label="Recherche" value="" onChange={() => {}} state="error" errorMessage="Aucun résultat" />);
    expect(screen.getByRole("searchbox", { name: "Recherche" })).toHaveAccessibleDescription("Aucun résultat");
  });
  it("associe la bulle d’erreur de case à cocher au contrôle", () => {
    render(<LibappCheckbox label="Conditions" checked={false} onChange={() => {}} errorMessage="Acceptez les conditions" />);
    expect(screen.getByRole("checkbox", { name: "Conditions" })).toHaveAccessibleDescription("Acceptez les conditions");
  });
  it("donne au texte d'exemple un gris contrasté", () => {
    expect(readFileSync("src/tokens.css", "utf8")).toMatch(/--input-text-placeholder: var\(--primitive-color-grey-800\)/);
  });
});
