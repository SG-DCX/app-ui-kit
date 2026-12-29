import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LibappOptionCard } from "@/components/ui/LibappOptionCard";
import { LibappCBDetail } from "@/components/ui/LibappCBDetail";

afterEach(cleanup);

describe("OptionCard", () => {
  it("affiche une photo décorative, jamais un pictogramme de remplacement", () => {
    const { container, rerender } = render(<LibappOptionCard title="Paiement sans contact" status="Actif" imageSrc="/photo.jpg" />);
    expect(container.querySelector("img")?.getAttribute("alt")).toBe("");
    rerender(<LibappOptionCard title="Paiement sans contact" status="Non souscrit" />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.firstElementChild!.firstElementChild!.querySelector("svg")).toBeNull();
  });
  it("laisse le titre passer sur deux lignes", () => {
    render(<LibappOptionCard title="Assurance moyens de paiement et achats en ligne" status="Actif" />);
    expect(screen.getByRole("heading").className).toContain("line-clamp-2");
  });
  it("utilise ButtonLink et nomme l'option dans le lien", () => {
    const onAction = vi.fn();
    render(<LibappOptionCard title="Paiement sans contact" status="Non souscrit" onAction={onAction} />);
    const link = screen.getByRole("button", { name: "Découvrir Paiement sans contact" });
    expect(link.className).toContain("--buttonlink-default-text");
    fireEvent.click(link);
    expect(onAction).toHaveBeenCalledOnce();
  });
});

describe("CBDetail", () => {
  it("compose deux ButtonAction et lit la fin du numéro de carte", () => {
    const onChangeCard = vi.fn();
    render(<LibappCBDetail lastFourDigits="6773" holderName="Dominique FAVRE" onChangeCard={onChangeCard} />);
    const change = screen.getByRole("button", { name: "Changer ma carte" });
    expect(change.className).toContain("--buttonaction-bg");
    expect(screen.getByRole("button", { name: "Ajouter une option" })).toBeInTheDocument();
    expect(screen.getByText("Carte se terminant par 6773")).toBeInTheDocument();
    fireEvent.click(change);
    expect(onChangeCard).toHaveBeenCalledOnce();
  });
});
