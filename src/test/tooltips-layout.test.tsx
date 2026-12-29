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
  it("affiche le compteur avec le composant Tag neutral", () => {
    const { container } = ui();
    const counter = container.querySelector('[aria-label="Étape 1 sur 3"]')!;
    expect(counter.textContent).toBe("1/3");
    expect(counter.className).toContain("bg-[var(--tag-neutral-bg)]");
    expect(counter.getAttribute("role")).toBe("img");
  });
  it("écrit le titre en SemiBold et dessine la croix en 16 px dans une zone de 24 px", () => {
    ui();
    expect(screen.getByRole("heading", { name: "Le titre" }).className).toContain("font-semibold");
    const close = screen.getByRole("button", { name: "Fermer l'aide" });
    expect(close.className).toContain("h-[var(--tooltip-close-size)]");
    expect(close.querySelector("svg")?.getAttribute("width")).toBe("16");
  });
  it("porte l'ombre sur la bulle et sa pointe", () => {
    ui();
    expect(screen.getByRole("dialog").className).toContain("[filter:drop-shadow(var(--tooltip-shadow))]");
  });
});
