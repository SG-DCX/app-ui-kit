import { readFileSync } from "node:fs";
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { LibappButton, BUTTON_MAX_CHARS } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { AppIcon } from "@/components/icons/AppIcon";

const label = "Confirmer le virement vers le compte de mon bénéficiaire";

describe("boutons sans troncature", () => {
  it("utilise une largeur fixe par taille, sans option de largeur", () => {
    render(<><LibappButton>Continuer</LibappButton><LibappButton size="sm">Valider</LibappButton></>);
    expect(screen.getByRole("button", { name: "Continuer" }).className).toContain("w-[var(--button-lg-width)]");
    expect(screen.getByRole("button", { name: "Valider" }).className).toContain("w-[var(--button-sm-width)]");
  });
  it("limite les libellés à 22 caractères (grand) et 10 (petit)", () => {
    expect(BUTTON_MAX_CHARS).toEqual({ lg: 22, sm: 10 });
  });
  it("conserve le libellé complet des liens et chevrons", () => {
    render(<><LibappButtonLink label={label} /><LibappButtonLink label={label} statusIcon="Right" icon={<AppIcon name="chevron-down" size={16} className="-rotate-90" />} /></>);
    expect(screen.getAllByRole("button", { name: label })).toHaveLength(2);
  });
  it("transmet la référence pour permettre la gestion du focus", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<LibappButton ref={ref}>Continuer</LibappButton>);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Continuer" }));
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });
  it("ne propose que deux tailles : 248×48 et 36px (120px)", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toContain("--button-lg-height: var(--size-control-48);");
    expect(css).toContain("--button-lg-width: var(--primitive-dimension-248);");
    expect(css).toContain("--button-sm-height: var(--size-control-36);");
    expect(css).toContain("--button-sm-width: var(--primitive-dimension-120);");
    expect(css).not.toMatch(/--button-[a-z-]*disabled/);
  });
  it("passe l'anneau de focus en blanc sur fond rouge ou sombre", () => {
    render(<><LibappButton>Clair</LibappButton>{(["primary", "secondary"] as const).map((v) => <LibappButton key={v} variant={v} tone="inverse">{v}</LibappButton>)}<LibappButton variant="tertiary" tone="inverse" icon={<svg />}>tertiary</LibappButton></>);
    expect(screen.getByRole("button", { name: "Clair" }).className).toContain("ring-[var(--color-border-brand-default)]");
    for (const name of ["primary", "secondary", "tertiary"]) {
      const { className } = screen.getByRole("button", { name });
      expect(className).toContain("focus-visible:outline-[var(--color-border-inverse)]");
      expect(className).not.toMatch(/focus-visible:ring|outline-none/);
    }
  });
  it("écarte l'anneau de focus du tertiaire de 4 px, sur fond clair comme sur fond rouge", () => {
    render(<>{(["default", "inverse"] as const).map((t) => <LibappButton key={t} variant="tertiary" tone={t} icon={<svg />}>{t}</LibappButton>)}<LibappButton>Continuer</LibappButton></>);
    for (const name of ["default", "inverse"]) expect(screen.getByRole("button", { name }).className).toContain("outline-offset-[var(--offset-focus-text)]");
    expect(screen.getByRole("button", { name: "Continuer" }).className).not.toContain("--offset-focus-text");
    expect(readFileSync("src/tokens.css", "utf8")).toContain("--offset-focus-text: var(--primitive-dimension-4);");
  });
  it("écarte aussi l'anneau de focus de ButtonLink de 4 px, dans la couleur du lien", () => {
    render(<LibappButtonLink label="Voir le détail" />);
    const { className } = screen.getByRole("button", { name: "Voir le détail" });
    expect(className).toContain("outline-offset-[var(--offset-focus-text)]");
    expect(className).toContain("focus-visible:outline-current");
    expect(className).toContain("rounded-[var(--buttonlink-focus-radius)]");
    expect(readFileSync("src/tokens.css", "utf8")).toContain("--buttonlink-focus-radius: var(--radius-pill);");
    expect(className).not.toMatch(/focus-visible:ring|outline-none/);
  });
  it("n'écrit aucune dimension en dur dans les boutons", () => {
    for (const f of ["LibappButton", "LibappButtonIcon", "LibappButtonLink"]) {
      expect(readFileSync(`src/components/ui/${f}.tsx`, "utf8")).not.toMatch(/\[\d+(\.\d+)?px\]/);
    }
    expect(readFileSync("src/components/ui/LibappButton.tsx", "utf8")).toContain("px-[var(--button-lg-padding-x)]");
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
