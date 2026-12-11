import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HomeNotifications } from "@/routes/maquettes/accueil";

afterEach(cleanup);

describe("Notifications ReviveHome de l'accueil", () => {
  it("présente plusieurs tuiles sans pastilles de pagination", () => {
    render(<HomeNotifications />);

    expect(screen.getByRole("region", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getAllByRole("group", { name: /sur 3/ })).toHaveLength(3);
    expect(screen.queryByRole("list", { name: "Pagination des notifications" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Afficher la notification/ })).not.toBeInTheDocument();
  });

  it("mesure 300px de large pour laisser apparaître la tuile suivante", () => {
    render(<HomeNotifications />);

    const slides = screen.getAllByRole("group", { name: /sur 3/ });
    expect(slides).toHaveLength(3);
    for (const slide of slides) {
      expect(slide).toHaveStyle({ width: "300px" });
    }
  });

  it("n'affiche aucune image dans les notifications", () => {
    render(<HomeNotifications />);

    expect(screen.getByRole("region", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("ferme uniquement la notification choisie", () => {
    render(<HomeNotifications />);

    fireEvent.click(screen.getByRole("button", { name: "Fermer la notification : Crédit : opération de 100 €" }));

    expect(screen.queryByRole("heading", { name: "Crédit : opération de 100 €" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Virement reçu" })).toBeInTheDocument();
    expect(screen.getAllByRole("group", { name: /sur 2/ })).toHaveLength(2);
  });

  it("retire le carrousel lorsque toutes les notifications sont fermées", () => {
    render(<HomeNotifications />);

    for (const title of ["Crédit : opération de 100 €", "Virement reçu", "Nouvelle carte disponible"]) {
      fireEvent.click(screen.getByRole("button", { name: `Fermer la notification : ${title}` }));
    }

    expect(screen.queryByRole("region", { name: "Notifications" })).not.toBeInTheDocument();
  });
});
