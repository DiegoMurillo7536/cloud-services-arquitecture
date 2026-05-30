// Gherkin: canvas-dnd.feature -> "un item ... en el catálogo"
import { describe, it, expect } from "vitest";
import { CATALOG } from "./catalog";
import { PALETTE } from "./palette";
import { GLYPHS } from "./glyphs";

describe("CATALOG", () => {
  it("expone las 5 categorías en orden", () => {
    expect(CATALOG.map((category) => category.id)).toEqual([
      "aws",
      "azure",
      "gcp",
      "agnostic",
      "flow",
    ]);
  });

  it("cada categoría tiene al menos un item", () => {
    for (const category of CATALOG) {
      expect(category.items.length).toBeGreaterThan(0);
    }
  });

  it("cada item usa el color de la paleta de su categoría", () => {
    for (const category of CATALOG) {
      for (const item of category.items) {
        expect(item.color).toBe(PALETTE[category.id]);
        expect(item.provider).toBe(category.id);
      }
    }
  });

  it("cada item referencia un glifo existente", () => {
    for (const category of CATALOG) {
      for (const item of category.items) {
        expect(GLYPHS[item.glyph]).toBeDefined();
      }
    }
  });

  it("los identificadores de los items son únicos", () => {
    const ids = CATALOG.flatMap((category) =>
      category.items.map((item) => item.id),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("incluye iconos agnósticos y figuras de flujo clave", () => {
    const labels = CATALOG.flatMap((category) =>
      category.items.map((item) => item.label),
    );
    expect(labels).toContain("Servidor");
    expect(labels).toContain("Base de datos");
    expect(labels).toContain("Proceso");
    expect(labels).toContain("Decisión");
  });

  it("asigna formas específicas a las figuras de flujo", () => {
    const flow = CATALOG.find((category) => category.id === "flow");
    const shapes = flow?.items.map((item) => item.shape) ?? [];
    expect(shapes).toContain("diamond");
    expect(shapes).toContain("rectangle");
    expect(shapes).toContain("stadium");
  });
});
