import { readFileSync } from "node:fs";
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { AppIcon } from "@/components/icons/AppIcon";

const label = "Confirmer le virement vers le compte de mon bénéficiaire";

describe("boutons sans troncature", () => {
  it.each(["standard", "hug"] as const)("conserve le libellé complet accessible en mode %s", (width) => {
    render(<LibappButton width={width} icon={<svg aria-label="Décor" />}>{label}</LibappButton>);
    expect(screen.getByRole("button", { name: label })).toHaveAccessibleName(label);
  });
  it("conserve le libellé complet des liens et chevrons", () => {
    render(<><LibappButtonLink label={label} /><LibappButtonLink label={label} statusIcon="Right" icon={<AppIcon name="chevron-down" className="-rotate-90" />} /></>);
    expect(screen.getAllByRole("button", { name: label })).toHaveLength(2);
  });
  it("transmet la référence pour permettre la gestion du focus", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<LibappButton ref={ref} width="hug">Continuer</LibappButton>);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Continuer" }));
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });
  it("ne propose que deux tailles : 48px (248px max) et 36px (120px)", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toContain("--button-lg-height: 48px;");
    expect(css).toContain("--button-lg-max-width: 248px;");
    expect(css).toContain("--button-sm-height: 36px;");
    expect(css).toContain("--button-sm-width: 120px;");
    expect(css).not.toMatch(/--button-[a-z-]*disabled/);
  });
  it("affiche le pictogramme obligatoire du bouton tertiaire en blanc", () => {
    render(<LibappButton variant="tertiary" tone="inverse" icon={<svg data-testid="picto" />}>Terminer plus tard</LibappButton>);
    const b = screen.getByRole("button", { name: "Terminer plus tard" });
    expect(b.className).toContain("--button-tertiary-inverse-text");
    expect(screen.getByTestId("picto")).toBeInTheDocument();
  });
});

describe("règle DCX : pas de texte tronqué", () => {
  it("n'applique jamais de troncature au libellé", () => {
    const { container } = render(<LibappButton>Continuer</LibappButton>);
    expect(container.querySelector(".truncate")).toBeNull();
  });
});
