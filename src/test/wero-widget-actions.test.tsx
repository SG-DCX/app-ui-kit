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
  it("rend des boutons icônes avec leur libellé visible dessous", () => {
    render(wero());

    for (const name of ["Demander", "QR code", "Envoyer"]) {
      const button = screen.getByRole("button", { name });
      // Le libellé est affiché sous la pastille et sert de nom accessible.
      expect(screen.getByText(name)).toBeInTheDocument();
      expect(button.textContent).toBe(name);
    }
  });

  it("applique la géométrie et les styles du Libapp_ButtonIcon", () => {
    render(wero());

    const demander = screen.getByRole("button", { name: "Demander" });
    const envoyer = screen.getByRole("button", { name: "Envoyer" });

    const pastille = demander.querySelector("span[aria-hidden]");
    expect(pastille?.className).toContain("w-[var(--buttonicon-label-size)]");
    expect(pastille?.className).toContain("rounded-[9999px]");
    expect(pastille?.className).toContain("var(--buttonicon-label-bg)");
    expect(envoyer.querySelector("span[aria-hidden]")?.className).toContain("var(--buttonicon-primary-bg)");
  });
});
