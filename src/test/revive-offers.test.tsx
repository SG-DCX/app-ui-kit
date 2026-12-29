import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";

afterEach(cleanup);

describe("Les offres du moment", () => {
  it("affiche le bandeau par défaut, empilé sous 340 px, avec sous-titre et bouton", () => {
    const onAction = vi.fn();
    const { container } = render(<LibappReviveHomeOffers onAction={onAction} />);
    expect(container.querySelector('[data-variant="banner"] > div')?.className).toContain("@max-[340px]:flex-col");
    expect(screen.getByText("Découvrez vos avantages").className).not.toContain("hidden");
    fireEvent.click(screen.getByRole("button", { name: "J'en profite" }));
    expect(onAction).toHaveBeenCalledOnce();
  });
  it("affiche la carte entièrement cliquable, sans croix, sous-titre ni second bouton", () => {
    const onAction = vi.fn();
    render(<LibappReviveHomeOffers variant="offer" onAction={onAction} onDismiss={() => {}} />);
    const card = screen.getByRole("button", { name: "Les offres du moment" });
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.queryByText("Découvrez vos avantages")).toBeNull();
    expect(screen.getByText("Les offres").className).toContain("--revive-highlight-text");
    fireEvent.click(card);
    expect(onAction).toHaveBeenCalledOnce();
  });
  it("garde les hauteurs en minimum et l'arrondi des tuiles", () => {
    const src = readFileSync("src/components/ui/LibappReviveHomeOffers.tsx", "utf8");
    expect(src).toContain("min-h-[var(--reviveoffers-height)]");
    expect(readFileSync("src/tokens.css", "utf8")).toContain("--revive-radius: var(--radius-8);");
  });
  it("prend ses boutons et ses croix dans le design system", () => {
    const read = (f: string) => readFileSync(`src/components/ui/${f}.tsx`, "utf8");
    expect(read("LibappRevive")).not.toMatch(/<button/);
    expect(read("LibappRevive")).toContain('variant="tertiary"');
    // Seule la carte `offer` est un bouton entier.
    expect(read("LibappReviveHomeOffers").match(/<button/g)).toHaveLength(1);
    for (const f of ["LibappRevive", "LibappReviveHome", "LibappReviveHomeOffers"]) expect(read(f)).toContain("<LibappButtonIcon");
  });
  it("n'utilise que des pictogrammes officiels dans la famille Revive", () => {
    for (const f of ["LibappRevive", "LibappReviveHome", "LibappReviveHomeOffers"]) {
      expect(readFileSync(`src/components/ui/${f}.tsx`, "utf8")).not.toContain("lucide-react");
    }
  });
});
