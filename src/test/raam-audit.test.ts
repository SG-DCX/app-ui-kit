import { describe, it, expect } from "vitest";
import { validateAuditInput, RAAM_MAX_INPUT } from "@/lib/raam-audit";

describe("Saisie de l'audit RAAM", () => {
  it("refuse une saisie vide ou trop courte", () => expect(validateAuditInput("  abc ")).not.toBeNull());
  it("refuse une saisie trop longue", () => expect(validateAuditInput("a".repeat(RAAM_MAX_INPUT + 1))).not.toBeNull());
  it("accepte un composant", () => expect(validateAuditInput('<button aria-label="Fermer">x</button>')).toBeNull());
});
