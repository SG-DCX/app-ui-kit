import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LibappButtonIcon } from "@/components/ui/LibappButtonIcon";

afterEach(cleanup);

const icon = <svg />;

describe("Variante avec libellé du Libapp_ButtonIcon", () => {
  it("affiche le texte sous la pastille et en fait le nom accessible", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Primary" label="Envoyer" />);

    const button = screen.getByRole("button", { name: "Envoyer" });
    const caption = screen.getByText("Envoyer");

    expect(caption).toBeInTheDocument();
    // Le nom vient du texte visible : pas de double nommage par aria-label.
    expect(button).not.toHaveAttribute("aria-label");
    expect(button.textContent).toBe("Envoyer");
  });

  it("conserve la pastille 32 × 32 et l'écartement de 8 px avec le libellé", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Secondary" label="Demander" />);

    const button = screen.getByRole("button", { name: "Demander" });
    const circle = button.querySelector("span[aria-hidden]");

    expect(circle?.className).toContain("w-[32px]");
    expect(circle?.className).toContain("h-[32px]");
    expect(circle?.className).toContain("rounded-[9999px]");
    expect(button.className).toContain("var(--buttonicon-label-gap)");
    expect(button.className).toContain("flex-col");
  });

  it("reste un cercle nu nommé par aria-label sans libellé", () => {
    render(<LibappButtonIcon icon={icon} variantStyle="Primary" aria-label="Fermer" />);

    const button = screen.getByRole("button", { name: "Fermer" });

    expect(button.className).toContain("w-[32px]");
    expect(button.textContent).toBe("");
  });
});
