import { describe, expect, it } from "vitest";
import { MAQUETTE_GROUPS } from "@/components/screens/maquette-pages";

describe("Maquette universes", () => {
  it("classifies the native app screens and their navigation entry points as LibApp", () => {
    expect(MAQUETTE_GROUPS.find((group) => group.id === "native")?.pages.map(([path]) => path)).toEqual([
      "/maquettes/accueil", "/maquettes/jauge", "/maquettes/connexion", "/maquettes/virements", "/maquettes/menu", "/maquettes/profil", "/maquettes/compte", "/maquettes/code-secret",
    ]);
  });
  it("classifies simulators and the financing proposal as Avenir webviews", () => {
    expect(MAQUETTE_GROUPS.find((group) => group.id === "webview")?.pages.map(([path]) => path)).toEqual([
      "/maquettes/simulateur-projet", "/maquettes/simulateur-charges", "/maquettes/proposition",
    ]);
  });
  it("keeps the unclassified beneficiary journey available separately", () => {
    expect(MAQUETTE_GROUPS.find((group) => group.id === "unconfirmed")?.pages.map(([path]) => path)).toEqual(["/maquettes/beneficiaire"]);
  });
});