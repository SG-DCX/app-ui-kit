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
