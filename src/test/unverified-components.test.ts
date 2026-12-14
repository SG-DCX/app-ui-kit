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
