import { describe, it, expect } from "vitest";
import { UNVERIFIED_COMPONENTS, isUnverified } from "@/lib/unverified-components";
describe("composants à vérifier", () => {
  it("liste exactement Input, OptionCard, AmountTile, ProgressBar", () => {
    expect([...UNVERIFIED_COMPONENTS].sort()).toEqual(["AmountTile", "Input", "OptionCard", "ProgressBar"]);
  });
  it("Button n'est pas à vérifier", () => {
    expect(isUnverified("Button")).toBe(false);
    expect(isUnverified("Input")).toBe(true);
  });
});

import { statusOf, sectionStatuses } from "@/lib/component-status";
describe("statuts des composants", () => {
  it("la nouvelle notification est Prochaine, l'actuelle reste Actuelle", () => {
    expect(statusOf("ReviveHome")).toBe("current");
    expect(statusOf("ReviveHome:next")).toBe("next");
    expect(sectionStatuses("ReviveHome").sort()).toEqual(["current", "next"]);
  });
});
