import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { LibappHeader } from "@/components/ui/LibappHeader";

describe("Header d'accueil rétractable", () => {
  it("réduit les actions tout en conservant la barre de statut et les quatre rubriques", () => {
    const { container } = render(<LibappHeader variant="home-tabs" collapsed onTabChange={() => {}} />);
    const actions = container.querySelector('[data-part="home-actions"]');

    expect(container.querySelector('[data-system="statusbar"]')).not.toBeNull();
    expect(screen.getAllByRole("tab")).toHaveLength(4);
    expect(actions).toHaveClass("h-0", "opacity-0", "motion-reduce:transition-none");
    expect(actions).toHaveAttribute("aria-hidden", "true");
    expect(actions).toHaveAttribute("inert");
    expect(screen.queryByRole("button", { name: "Contact" })).not.toBeInTheDocument();
  });

  it("garde les actions et les rubriques utilisables à l'état déployé", () => {
    const onTabChange = vi.fn();
    const { container } = render(<LibappHeader variant="home-tabs" onTabChange={onTabChange} />);

    expect(screen.getByRole("button", { name: "Contact" })).toBeVisible();
    expect(container.querySelector('[data-part="home-actions"]')).not.toHaveAttribute("inert");
    fireEvent.click(screen.getByRole("tab", { name: "Emprunter" }));
    expect(onTabChange).toHaveBeenCalledWith("Emprunter");
  });

  it("partage les valeurs de rétraction entre les tokens CSS et W3C", () => {
    const css = readFileSync("src/tokens.css", "utf8");
    const w3c = JSON.parse(readFileSync("src/tokens.w3c.json", "utf8"));

    expect(css).toMatch(/--header-actions-height:\s*var\(--min-height-44\);/);
    expect(css).toMatch(/--header-collapse-duration:\s*var\(--motion-duration-standard\);/);
    expect(w3c.component.header["actions-height"].$value).toBe("{semantic.min-height.44}");
    expect(w3c.component.header["collapse-duration"].$value).toBe("{semantic.motion.duration.standard}");
    expect(w3c.component.header["collapse-easing"].$value).toBe("{semantic.motion.easing.standard}");
  });
});
