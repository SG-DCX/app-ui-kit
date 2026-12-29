import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readdirSync, readFileSync } from "node:fs";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";
import { LibappHeader } from "@/components/ui/LibappHeader";

afterEach(cleanup);

const dir = "src/components/ui";
const files = readdirSync(dir).filter((f) => /^(Libapp.*|LibAppDrawer|Tooltips)\.tsx$/.test(f));
const classOf = (name: string) => screen.getByRole("button", { name }).className;

describe("Anneau de focus commun", () => {
  it("n'est jamais écrit à la main dans un composant", () => {
    for (const file of files) {
      const source = readFileSync(`${dir}/${file}`, "utf8");
      expect(source, file).not.toMatch(/focus-visible:(ring|outline)/);
    }
  });
  it("équipe chaque bouton du kit", () => {
    for (const file of files) {
      const source = readFileSync(`${dir}/${file}`, "utf8");
      if (/<button\b/.test(source)) expect(source, file).toMatch(/libapp-focus/);
    }
  });
  it("est rouge sur fond clair et blanc sur fond rouge ou foncé", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toContain("--focus-ring-color: var(--color-border-brand-default);");
    expect(css).toContain("--focus-ring-color-inverse: var(--color-border-inverse);");
    render(<><LibappButton>Clair</LibappButton><LibappButton tone="inverse">Rouge</LibappButton><LibappButtonLink theme="Dark" label="Lien" /><LibappHeader variant="back-only" title="Titre" /></>);
    expect(classOf("Clair")).not.toContain("libapp-focus-inverse");
    for (const name of ["Rouge", "Lien", "Retour"]) expect(classOf(name)).toContain("libapp-focus-inverse");
  });
  it("s'écarte de 2 px d'un élément plein, de 4 px d'un texte ou d'un pictogramme", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toContain("--focus-ring-offset: var(--offset-focus);");
    expect(css).toContain("--focus-ring-offset-text: var(--offset-focus-text);");
    render(<><LibappButton>Plein</LibappButton><LibappButton variant="tertiary" icon={<svg />}>Texte</LibappButton></>);
    expect(classOf("Plein")).toMatch(/libapp-focus /);
    expect(classOf("Texte")).toContain("libapp-focus-text");
  });
  it("entoure la case de la Checkbox", () => {
    const { container } = render(<LibappCheckbox label="J'accepte" checked={false} onChange={() => {}} />);
    expect(container.querySelector("input + span")?.className).toContain("libapp-focus-peer");
  });
});
