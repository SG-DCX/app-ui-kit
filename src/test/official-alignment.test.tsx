import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { LibappCheckbox } from "@/components/ui/LibappCheckbox";

const css = readFileSync("src/tokens.css", "utf8");
/** Suit les alias jusqu'à la valeur finale. */
const value = (name: string): string => {
  const raw = css.match(new RegExp(`\\s${name}:\\s*([^;]+);`))![1]!;
  const alias = raw.match(/^var\((--[a-z0-9-]+)\)$/);
  return alias ? value(alias[1]!) : raw;
};

/** Valeurs relevées dans la librairie officielle LIB CT-APP. */
describe("Alignement sur la librairie officielle", () => {
  it.each([
    ["--button-primary-bg-default", "#E9041E"],
    ["--checkbox-bg-checked", "#29873D"],
    ["--button-secondary-border-default", "#545454"],
    ["--button-secondary-text-default", "#545454"],
    ["--button-border-width", "2px"],
    ["--modal-radius", "8px"],
    ["--modal-title-font-size", "20px"],
    ["--modal-overlay-bg", "rgba(1, 0, 53, 0.6)"],
    ["--drawer-overlay-bg", "rgba(1, 0, 53, 0.6)"],
    ["--drawer-bg-default", "#FBFBFB"],
    ["--drawer-title-font-size", "20px"],
    ["--toaster-radius", "8px"],
    ["--toaster-min-height", "56px"],
    ["--toaster-font-size", "16px"],
    ["--input-radius", "4px"],
    ["--input-border-width-error", "2px"],
    ["--tag-font-size", "14px"],
    ["--tile-avatar-bg", "#333333"],
    ["--tile-subtitle-text", "#000000"],
    ["--widget-radius", "8px"],
    ["--tabs-indicator-height", "2px"],
  ])("%s = %s", (name, expected) => expect(value(name)).toBe(expected));

  it("garde ProgressStep en prune et MessageInfo sur fond bleu", () => {
    expect(value("--progressstep-fill-active")).toBe("#9F2D62");
    expect(value("--messageinfo-bg")).toBe("#E1F5FE");
  });

  it("Checkbox : vert cochée, rouge seulement en erreur", () => {
    const { container, rerender } = render(<LibappCheckbox label="Conditions" checked onChange={() => {}} />);
    const box = () => container.querySelector("label > span")!.className;
    expect(box()).toContain("bg-[var(--checkbox-bg-checked)]");
    rerender(<LibappCheckbox label="Conditions" checked errorMessage="À vérifier" onChange={() => {}} />);
    expect(box()).toContain("bg-[var(--checkbox-bg-checked-error)]");
  });
});
