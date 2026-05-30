// Gherkin: snap-to-grid.feature / catalog -> "La paleta no excede 5 colores"
import { describe, it, expect } from "vitest";
import { PALETTE, PALETTE_KEYS } from "./palette";

describe("PALETTE", () => {
  it("define como máximo 5 colores (uno por categoría)", () => {
    expect(Object.keys(PALETTE).length).toBeLessThanOrEqual(5);
  });

  it("usa el naranja característico para AWS", () => {
    expect(PALETTE.aws).toBe("#FF9900");
  });

  it("expone una clave por cada categoría en orden", () => {
    expect(PALETTE_KEYS).toEqual(["aws", "azure", "gcp", "agnostic", "flow"]);
  });

  it("todos los colores son hexadecimales válidos de 6 dígitos", () => {
    for (const color of Object.values(PALETTE)) {
      expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });

  it("no repite ningún color entre categorías", () => {
    const colors = Object.values(PALETTE);
    expect(new Set(colors).size).toBe(colors.length);
  });
});
