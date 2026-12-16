import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HomeNotifications } from "@/routes/maquettes/accueil";

afterEach(cleanup);

describe("Notifications ReviveHome de l'accueil", () => {
  it("présente plusieurs tuiles sans pastilles de pagination", () => {
    render(<HomeNotifications />);

    expect(screen.getByRole("region", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getAllByRole("group", { name: /sur 5/ })).toHaveLength(5);
    expect(screen.queryByRole("list", { name: "Pagination des notifications" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Afficher la notification/ })).not.toBeInTheDocument();
  });

  it("donne 316px aux alertings comme aux bannières Revive", () => {
    render(<HomeNotifications />);
    const slides = screen.getAllByRole("group", { name: /sur 5/ });
    for (const slide of slides) {
      expect(slide).toHaveStyle({ width: "316px" });
    }
    expect(slides.filter((s) => s.getAttribute("aria-roledescription") === "offre")).toHaveLength(2);
  });

  it("ferme uniquement la notification choisie", () => {
    render(<HomeNotifications />);

    fireEvent.click(screen.getByRole("button", { name: "Fermer la notification : Crédit : opération de 100 €" }));

    expect(screen.queryByRole("heading", { name: "Crédit : opération de 100 €" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Virement reçu" })).toBeInTheDocument();
    expect(screen.getAllByRole("group", { name: /sur 4/ })).toHaveLength(4);
  });

  it("retire le carrousel lorsque toutes les notifications sont fermées", () => {
    render(<HomeNotifications />);

    for (const title of ["Crédit : opération de 100 €", "Virement reçu", "Nouvelle carte disponible"]) {
      fireEvent.click(screen.getByRole("button", { name: `Fermer la notification : ${title}` }));
    }
    for (const button of screen.getAllByRole("button", { name: /^Fermer : / })) fireEvent.click(button);

    expect(screen.queryByRole("region", { name: "Notifications" })).not.toBeInTheDocument();
  });
});
