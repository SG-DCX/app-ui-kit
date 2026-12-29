import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
  it("transmet chaque action à son propre callback sans déclencher l’accès au service", () => {
    const service = vi.fn();
    const demander = vi.fn();
    const qr = vi.fn();
    const envoyer = vi.fn();
    render(<LibappWidget type="Wero" title="Paiement mobile" service={{label: 'Accéder au service', onClick: service}} actions={[
      {label: 'Demander', icon: null, onClick: demander},
      {label: 'QR code', icon: null, onClick: qr},
      {label: 'Envoyer', icon: null, primary: true, onClick: envoyer},
    ]} />);
    fireEvent.click(screen.getByRole('button', {name: 'Demander'}));
    expect(demander).toHaveBeenCalledOnce();
    expect(qr).not.toHaveBeenCalled();
    expect(envoyer).not.toHaveBeenCalled();
    expect(service).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', {name: 'QR code'}));
    fireEvent.click(screen.getByRole('button', {name: 'Envoyer'}));
    fireEvent.click(screen.getByRole('button', {name: 'Accéder au service'}));
    expect(qr).toHaveBeenCalledOnce();
    expect(envoyer).toHaveBeenCalledOnce();
    expect(service).toHaveBeenCalledOnce();
  });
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
    expect(pastille?.className).toContain("rounded-[var(--buttonicon-radius)]");
    expect(pastille?.className).toContain("var(--buttonicon-label-bg)");
    expect(envoyer.querySelector("span[aria-hidden]")?.className).toContain("var(--buttonicon-primary-bg)");
  });
});
