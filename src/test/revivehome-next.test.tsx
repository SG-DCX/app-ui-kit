import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
describe("ReviveHome version prochaine", () => {
  it("affiche date, ligne d'info et titre", () => {
    render(<LibappReviveHome version="next" date="3 décembre 2026" info="Compte N°0385 76543 7632" title="Vous avez reçu un virement instantané" description="Virement" onDismiss={() => {}} />);
    expect(screen.getByText("3 décembre 2026")).toBeTruthy();
    expect(screen.getByText("Compte N°0385 76543 7632")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Vous avez reçu un virement instantané" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Fermer la notification" })).toBeTruthy();
  });
});
