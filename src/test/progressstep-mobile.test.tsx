import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
describe("ProgressStep mobile", () => {
  it("affiche le compteur n/total à droite", () => {
    render(<LibappProgressStep totalSteps={3} currentStep={2} stepTitle="Nouveau code" />);
    expect(screen.getByLabelText("Étape 2 sur 3").textContent).toBe("2/3");
  });
  it("annonce l'étape quand la barre est seule, et à chaque changement", () => {
    const { rerender } = render(<LibappProgressStep totalSteps={4} currentStep={2} showTitleStep={false} />);
    expect(screen.getByRole("status").textContent).toBe("Étape 2 sur 4");
    rerender(<LibappProgressStep totalSteps={4} currentStep={3} showTitleStep={false} />);
    expect(screen.getByRole("status").textContent).toBe("Étape 3 sur 4");
  });
  it("n'annonce pas deux fois l'étape avec un titre", () => {
    render(<LibappProgressStep totalSteps={4} currentStep={2} stepTitle="Montant" />);
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("prune et gris", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toMatch(/--progressstep-fill-active:\s*var\(--color-bg-highlight\)/);
    expect(css).toMatch(/--progressstep-track-default:\s*var\(--color-bg-subtle\)/);
  });
});
