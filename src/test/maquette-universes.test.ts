import { describe, expect, it } from "vitest";
import { MAQUETTE_GROUPS, PROTO_ENTRY, PROTO_PAGES, HIDDEN_MAQUETTE_GROUPS } from "@/components/screens/maquette-pages";

describe("Maquette universes", () => {
  it("opens the prototype on the home page", () => {
    expect(PROTO_ENTRY).toBe("/maquettes/accueil");
  });
  it("retains exactly five pages outside the active prototype", () => {
    const hiddenPaths = HIDDEN_MAQUETTE_GROUPS.flatMap((group) => group.pages.map(([path]) => path));
    expect(hiddenPaths).toEqual(["/maquettes/code-secret", "/maquettes/simulateur-projet", "/maquettes/simulateur-charges", "/maquettes/proposition", "/maquettes/beneficiaire"]);
    expect(PROTO_PAGES.some(([path]) => new Set<string>(hiddenPaths).has(path))).toBe(false);
  });
  it("classifies the native app screens and their navigation entry points as LibApp", () => {
    expect(MAQUETTE_GROUPS.find((group) => group.id === "native")?.pages.map(([path]) => path)).toEqual([
      "/maquettes/accueil", "/maquettes/jauge", "/maquettes/connexion", "/maquettes/virements", "/maquettes/menu", "/maquettes/contact", "/maquettes/profil", "/maquettes/compte",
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