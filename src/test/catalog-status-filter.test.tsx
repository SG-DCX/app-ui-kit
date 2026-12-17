import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CatalogStatusFilter } from "@/routes/composants";

describe("Filtres du catalogue", () => {
  it("expose quatre filtres avec un état sélectionné explicite", () => {
    render(<CatalogStatusFilter value="all" onChange={() => {}} />);

    const group = screen.getByRole("group", { name: "Filtrer par statut" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(4);
    expect(screen.getByRole("button", { name: "Tous" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Prochains" })).toHaveAttribute("aria-pressed", "false");
  });

  it("transmet le filtre choisi", () => {
    const onChange = vi.fn();
    render(<CatalogStatusFilter value="all" onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "À vérifier" }));
    expect(onChange).toHaveBeenCalledWith("to-verify");
  });
});
