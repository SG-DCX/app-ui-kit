import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LibappWidget } from "@/components/ui/LibappWidget";

afterEach(cleanup);

const cashback = () => (
  <LibappWidget
    type="Cashback"
    title="Cashback"
    cashback={{ amount: "12,40 €", pending: "3,10 € en attente", ctaLabel: "Mes offres", onCta: () => {} }}
  />
);

describe("Bouton du widget Cashback", () => {
  it("garde le pictogramme à côté du libellé, jamais sous lui", () => {
    render(cashback());

    const button = screen.getByRole("button", { name: "Mes offres" });
    const icon = button.querySelector("svg");
    const label = button.querySelector("span");

    expect(icon).not.toBeNull();
    // L'icône est portée par la prop `icon` : elle vit dans sa propre boîte,
    // sœur du libellé, et non dans le span du texte où elle passerait à la ligne.
    expect(icon?.parentElement).not.toBe(label);
    expect(label?.textContent).toBe("Mes offres");
    expect(label?.contains(icon!)).toBe(false);
  });

  it("utilise la taille primaire 248 × 48 pour laisser la place au pictogramme", () => {
    render(cashback());

    const button = screen.getByRole("button", { name: "Mes offres" });
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("data-size", "lg");
  });
});
