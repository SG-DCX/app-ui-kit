import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LibappHeader } from "@/components/ui/LibappHeader";

afterEach(cleanup);

describe("Header : fond blanc et logo", () => {
  it("affiche surface en noir sur blanc, avec un anneau de focus rouge", () => {
    render(<LibappHeader variant="surface" title="Simulateur de financement" onBack={() => {}} />);
    expect(screen.getByRole("banner").className).toContain("bg-[var(--header-surface-bg)]");
    const back = screen.getByRole("button", { name: "Retour" });
    expect(back.className).toContain("text-[var(--header-surface-icon)]");
    expect(back.className).not.toContain("libapp-focus-inverse");
  });
  it("n'affiche sur surface que les actions fournies", () => {
    render(<LibappHeader variant="surface" title="Étape" onMore={() => {}} />);
    expect(screen.queryByRole("button", { name: "Rechercher" })).toBeNull();
    expect(screen.getByRole("button", { name: "Plus d'options" })).toBeInTheDocument();
  });
  it("laisse un titre long passer sur deux lignes", () => {
    render(<LibappHeader variant="search-actions" title="Simulateur de financement" />);
    expect(screen.getByRole("heading").className).toContain("line-clamp-2");
  });
  it("compose preconnection avec la barre de statut commune et le logo officiel", () => {
    render(<LibappHeader variant="preconnection" />);
    expect(screen.getByRole("img", { name: "SG — L’avenir c’est vous" }).getAttribute("src")).toContain("sg-signature");
    expect(screen.getByRole("banner").textContent).toContain("09:41");
  });
});
