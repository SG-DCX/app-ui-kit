import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";

afterEach(cleanup);

const icon = <svg />;

describe("Variante avec libellé du Libapp_ButtonIcon", () => {
  it("arrondit l'anneau de focus autour de la pastille et du libellé", () => {
    render(<LibappButtonIcon icon={icon} label="Envoyer" />);
    const { className } = screen.getByRole("button", { name: "Envoyer" });
    expect(className).toContain("rounded-[var(--radius-12)]");
    expect(className).toContain("focus-visible:outline-offset-[var(--offset-focus-text)]");
  });
  it("affiche le texte sous la pastille et en fait le nom accessible", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Primary" label="Envoyer" />);

    const button = screen.getByRole("button", { name: "Envoyer" });
    const caption = screen.getByText("Envoyer");

    expect(caption).toBeInTheDocument();
    // Le nom vient du texte visible : pas de double nommage par aria-label.
    expect(button).not.toHaveAttribute("aria-label");
    expect(button.textContent).toBe("Envoyer");
  });

  it("utilise la pastille 56 × 56 à ombre portée sans contour et l'écartement de 8 px avec le libellé", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Secondary" label="Demander" />);

    const button = screen.getByRole("button", { name: "Demander" });
    const circle = button.querySelector("span[aria-hidden]");

    expect(circle?.className).toContain("w-[var(--buttonicon-label-size)]");
    expect(circle?.className).toContain("shadow-[var(--buttonicon-label-shadow)]");
    expect(circle?.className).toContain("border-0");
    expect(circle?.className).toContain("rounded-[var(--buttonicon-radius)]");
    expect(button.className).toContain("var(--buttonicon-label-gap)");
    expect(button.className).toContain("flex-col");
  });

  it("reprend les mesures des quickaccess", () => {
    const css = require("node:fs").readFileSync("src/tokens.css", "utf8");
    expect(css).toContain("--buttonicon-label-size: var(--size-control-56);");
    expect(css).toContain("--buttonicon-label-icon-size: var(--size-icon-32);");
    expect(css).toContain("--buttonicon-label-font-size: var(--font-size-16);");
  });

  it("reste un cercle nu nommé par aria-label sans libellé", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Primary" aria-label="Fermer" />);

    const button = screen.getByRole("button", { name: "Fermer" });

    expect(button.className).toContain("size-[var(--buttonicon-size)]");
    expect(button.textContent).toBe("");
  });
});
