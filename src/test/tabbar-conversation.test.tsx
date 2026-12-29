import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LibappTabbar } from "@/components/ui/LibappTabbar";

describe("Tabbar : conversation SG IA en cours", () => {
  it("affiche la bulle uniquement sur SG IA", () => {
    const { container } = render(<LibappTabbar activeTab="accueil" onTabChange={() => {}} assistantConversation />);
    const bubbles = container.querySelectorAll('[data-badge="conversation"]');
    expect(bubbles).toHaveLength(1);
    expect(screen.getByRole("button", { name: /conversation en cours/ })).toBeTruthy();
  });
  it("absente par défaut", () => {
    const { container } = render(<LibappTabbar activeTab="accueil" onTabChange={() => {}} />);
    expect(container.querySelector('[data-badge="conversation"]')).toBeNull();
  });
});

describe("Tabbar : pastille et onglet Contact", () => {
  it("annonce la pastille au lecteur d'écran", () => {
    render(<LibappTabbar activeTab="accueil" onTabChange={() => {}} badges={{ menu: true }} />);
    expect(screen.getByRole("button", { name: /^Menu ?, nouveauté$/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Cartes" })).toBeTruthy();
  });
  it("n'annonce que la conversation quand les deux sont présentes", () => {
    render(<LibappTabbar activeTab="accueil" onTabChange={() => {}} badges={{ sobot: true }} assistantConversation />);
    expect(screen.getByRole("button", { name: /^SG IA ?, conversation en cours$/ })).toBeTruthy();
  });
  it("affiche l'icône pleine de Contact à la sélection", () => {
    const { container } = render(<LibappTabbar variant="simulator" activeTab="contact" onTabChange={() => {}} />);
    expect(container.querySelector('[data-icon-variant="contact-filled"]')).not.toBeNull();
  });
});
