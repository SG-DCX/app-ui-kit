import { describe, it, expect } from "vitest";
import { UNVERIFIED_COMPONENTS, isUnverified } from "@/lib/unverified-components";
describe("composants à vérifier", () => {
  it("liste exactement Input, OptionCard, AmountTile", () => {
    expect([...UNVERIFIED_COMPONENTS].sort()).toEqual(["AmountTile", "Input", "OptionCard"]);
  });
  it("Button n'est pas à vérifier", () => {
    expect(isUnverified("Button")).toBe(false);
    expect(isUnverified("Input")).toBe(true);
  });
});

import { statusOf, sectionStatuses } from "@/lib/component-status";
describe("statuts des composants", () => {
  it("les bannières publicitaires Revive sont prochaines, pas développées immédiatement", () => {
    expect(statusOf("Revive")).toBe("next");
    expect(sectionStatuses("Revive")).toEqual(["next"]);
  });
  it("les offres du moment sont également prochaines", () => {
    expect(statusOf("ReviveHomeOffers")).toBe("next");
    expect(sectionStatuses("ReviveHomeOffers")).toEqual(["next"]);
  });
  it("Secretcode est un nouveau composant prochain, pas encore développé", () => {
    expect(statusOf("Secretcode")).toBe("next");
    expect(sectionStatuses("Secretcode")).toEqual(["next"]);
  });
  it("ProgressBar est actuel et confirmé en production", () => {
    expect(statusOf("ProgressBar")).toBe("current");
    expect(sectionStatuses("ProgressBar")).toEqual(["current"]);
    expect(isUnverified("ProgressBar")).toBe(false);
  });
  it("le modèle unique d’alerting reste Prochain", () => {
    expect(statusOf("ReviveHome")).toBe("next");
    expect(sectionStatuses("ReviveHome").sort()).toEqual(["next"]);
  });
  it("Tabs : la version à trait rouge est prochaine, la version neutre est en production", () => {
    expect(statusOf("Tabs:black")).toBe("next");
    expect(statusOf("Tabs:neutral")).toBe("current");
    expect(statusOf("Tabs")).toBe("current");
    expect(sectionStatuses("Tabs").sort()).toEqual(["current", "next"]);
  });
  it("Tooltips et sa version avec voile sont Prochains", () => {
    expect(statusOf("Tooltips")).toBe("next");
    expect(sectionStatuses("Tooltips").sort()).toEqual(["next"]);
  });
});
