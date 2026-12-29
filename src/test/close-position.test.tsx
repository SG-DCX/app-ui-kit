import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { LibAppDrawer } from "@/components/ui/LibAppDrawer";
import { LibappModal } from "@/components/ui/LibappModal";

afterEach(cleanup);

/** Zone tactile 32 px, dessin 16 px : 8 px de décalage placent le dessin à 16 px du bord. */
describe("Croix de fermeture à 16 px du bord", () => {
  it("Modal : zone tactile à 8 px des bords", () => {
    render(<LibappModal open onClose={() => {}} title="Confirmer ?" />);
    expect(screen.getByRole("button", { name: "Fermer" }).className).toContain("right-[var(--modal-close-offset)]");
    expect(readFileSync("src/tokens.css", "utf8")).toContain("--modal-close-offset: var(--spacing-8);");
  });
  it("Drawer : zone tactile décalée de 8 px dans la marge", () => {
    render(<LibAppDrawer open onClose={() => {}} title="Assistance">Texte</LibAppDrawer>);
    expect(screen.getByRole("button", { name: "Fermer" }).className).toContain("-mr-[var(--spacing-8)]");
  });
});
