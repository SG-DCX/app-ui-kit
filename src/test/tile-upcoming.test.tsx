import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibappTile } from "@/components/ui/LibappTile";

afterEach(cleanup);

const css = readFileSync("src/tokens.css", "utf8");
const resolve = (name: string): string => {
  const value = css.match(new RegExp(`${name}:\\s*([^;]+);`))![1]!.trim();
  const alias = value.match(/^var\((--[\w-]+)\)$/);
  return alias ? resolve(alias[1]!) : value;
};
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(resolve(a)), luminance(resolve(b))].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

describe("Tile : opération à venir", () => {
  it("n'atténue pas ses textes", () => {
    const { container } = render(<LibappTile type="CompteDetail À venir" title="Loyer" subtitle="Le 5 janvier" amount="- 46,65 €" />);
    const tile = container.firstElementChild!;
    expect(tile.className).toContain("border-dashed");
    expect(tile.className).toContain("bg-[var(--color-bg-surface)]");
    expect(tile.className).not.toMatch(/opacity|shadow-/);
    expect(screen.getByText("- 46,65 €")).toBeInTheDocument();
  });
  it("respecte 4,5:1 pour le titre, le sous-titre et un montant reçu", () => {
    for (const text of ["--color-text-primary", "--color-text-secondary", "--tile-amount-positive"]) {
      expect(contrast(text, "--color-bg-surface"), text).toBeGreaterThanOrEqual(4.5);
    }
  });
});
