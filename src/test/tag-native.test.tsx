import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { Tag } from "@/components/ui/Tag";
describe("Tag : deux tags natifs", () => {
  it("neutral par défaut en Regular", () => {
    render(<Tag label="Débit différé" />);
    expect(screen.getByText("Débit différé").className).toContain("font-[number:var(--font-weight-regular)]");
  });
  it("highlight prune en Regular", () => {
    render(<Tag variant="highlight" label="Découvrir" />);
    const el = screen.getByText("Découvrir");
    expect(el.className).toContain("font-[number:var(--font-weight-regular)]");
    expect(el.className).toContain("--tag-highlight-bg");
  });
  it("prune #9F2D62 et anciennes couleurs supprimées", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    expect(css).toMatch(/--primitive-color-plum-700:\s*#9F2D62;/);
    expect(css).not.toMatch(/--tag-red-bg/);
  });
});
