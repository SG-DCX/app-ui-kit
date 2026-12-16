import { afterEach, describe, it, expect } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
afterEach(cleanup);
describe("ReviveHome — modèle unique d’alerting", () => {
  it("fournit la date, le compte et l’alerte du template", () => {
    render(<LibappReviveHome date="3 décembre 2026" info="Compte N°0385 76543 7632" title="Vous avez reçu un virement instantané" onDismiss={() => {}} />);
    expect(screen.getByText("3 décembre 2026")).toBeInTheDocument();
    expect(screen.getByText("Compte N°0385 76543 7632")).toBeInTheDocument();
    expect(screen.getByText("Vous avez reçu un virement instantané")).toBeInTheDocument();
  });
  it("ferme l’alerting sans déclencher son ouverture", () => {
    let dismissals = 0; let openings = 0;
    render(<LibappReviveHome date="3 décembre 2026" info="Compte" title="Virement reçu" onDismiss={() => { dismissals++; }} onClick={() => { openings++; }} />);
    fireEvent.click(screen.getByRole("button", { name: "Fermer la notification" }));
    expect(dismissals).toBe(1); expect(openings).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Compte Virement reçu" }));
    expect(openings).toBe(1);
  });
});
