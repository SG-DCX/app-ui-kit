import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";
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
  it("donne au texte d'exemple un gris contrasté", () => {
    expect(readFileSync("src/tokens.css", "utf8")).toMatch(/--input-text-placeholder: var\(--primitive-color-grey-800\)/);
  });
});
