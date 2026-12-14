import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { LibappProgressStep } from "@/components/ui/LibappProgressStep";
describe("ProgressStep mobile", () => {
  it("affiche le compteur n/total à droite", () => {
    render(<LibappProgressStep totalSteps={3} currentStep={2} stepTitle="Nouveau code" />);
    expect(screen.getByLabelText("Étape 2 sur 3").textContent).toBe("2/3");
  });
  it("prune et gris", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toMatch(/--progressstep-fill-active:\s*var\(--primitive-color-plum-700\)/);
    expect(css).toMatch(/--progressstep-track-default:\s*var\(--primitive-color-grey-100\)/);
  });
});
