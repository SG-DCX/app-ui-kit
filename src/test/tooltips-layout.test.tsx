import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Tooltips } from "@/components/ui/Tooltips";

describe("Tooltips selon la capture DCX", () => {
  const ui = () => render(<Tooltips title="Le titre" description="Le texte" step={1} totalSteps={3} onNext={() => {}} onClose={() => {}} />);
  it("nomme la bulle et associe son texte descriptif", () => {
    ui();
    expect(screen.getByRole("dialog", { name: "Le titre" })).toHaveAccessibleDescription("Le texte");
  });
  it("met la croix dans la rangée du titre", () => {
    const { container } = ui();
    const header = container.querySelector('[data-part="header"]')!;
    expect(header.textContent).toContain("Le titre");
    expect(header.contains(screen.getByRole("button", { name: "Fermer l'aide" }))).toBe(true);
  });
  it("met le compteur et le bouton Suivant dans la rangée du bas", () => {
    const { container } = ui();
    const footer = container.querySelector('[data-part="footer"]')!;
    expect(footer.contains(screen.getByRole("button", { name: "Suivant" }))).toBe(true);
    expect(footer.querySelector('[aria-label="Étape 1 sur 3"]')).not.toBeNull();
  });
  it("affiche le numéro de l'étape en gras, le total en regular", () => {
    const { container } = ui();
    const current = container.querySelector('[data-part="current-step"]')!;
    expect(current.textContent).toBe("1");
    expect(current.className).toContain("font-bold");
    expect(current.parentElement!.textContent).toBe("1/3");
  });
});
