import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LibappWidget } from "@/components/ui/LibappWidget";

afterEach(cleanup);

const wero = () => (
  <LibappWidget
    type="Wero"
    title="Paiement mobile"
    service={{ label: "Accéder au service", onClick: () => {} }}
    actions={[
      { label: "Demander", icon: <svg /> },
      { label: "QR code", icon: <svg /> },
      { label: "Envoyer", icon: <svg />, primary: true },
    ]}
  />
);

describe("Actions du widget Wero", () => {
  it("rend des boutons icônes classiques, sans libellé visible", () => {
    render(wero());

    for (const name of ["Demander", "QR code", "Envoyer"]) {
      const button = screen.getByRole("button", { name });
      // Le nom est porté par aria-label : rien n'est écrit sous l'icône.
      expect(screen.queryByText(name)).toBeNull();
      expect(button.textContent).toBe("");
    }
  });

  it("applique la géométrie et les styles du Libapp_ButtonIcon", () => {
    render(wero());

    const demander = screen.getByRole("button", { name: "Demander" });
    const envoyer = screen.getByRole("button", { name: "Envoyer" });

    expect(demander.className).toContain("w-[32px]");
    expect(demander.className).toContain("h-[32px]");
    expect(demander.className).toContain("rounded-[9999px]");
    expect(demander.className).toContain("var(--buttonicon-secondary-bg)");
    expect(envoyer.className).toContain("var(--buttonicon-primary-bg)");
  });
});
