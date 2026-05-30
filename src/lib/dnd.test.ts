// Gherkin: canvas-dnd.feature
import { describe, it, expect } from "vitest";
import {
  DRAG_MIME,
  createNodeId,
  createNodeFromItem,
  itemToNodeData,
  serializeItem,
  parseItem,
} from "./dnd";
import { CATALOG } from "../data/catalog";

const sample = CATALOG[3].items[0]; // "Servidor"

describe("dnd helpers", () => {
  it("expone un tipo MIME propio para el arrastre", () => {
    expect(DRAG_MIME).toMatch(/archcanvas/);
  });

  it("genera identificadores únicos", () => {
    expect(createNodeId()).not.toBe(createNodeId());
  });

  it("itemToNodeData copia solo los campos visuales", () => {
    expect(itemToNodeData(sample)).toEqual({
      label: sample.label,
      glyph: sample.glyph,
      color: sample.color,
      shape: sample.shape,
    });
  });

  it("createNodeFromItem crea un nodo iconNode en la posición dada", () => {
    const node = createNodeFromItem(sample, { x: 5, y: 6 });
    expect(node.type).toBe("iconNode");
    expect(node.position).toEqual({ x: 5, y: 6 });
    expect(node.data.label).toBe(sample.label);
    expect(typeof node.id).toBe("string");
  });

  it("createNodeFromItem acepta un id explícito", () => {
    const node = createNodeFromItem(sample, { x: 0, y: 0 }, "fixed-id");
    expect(node.id).toBe("fixed-id");
  });

  it("serializeItem/parseItem hacen ida y vuelta", () => {
    expect(parseItem(serializeItem(sample))).toEqual(sample);
  });

  it("parseItem devuelve null con cadena vacía", () => {
    expect(parseItem("")).toBeNull();
  });

  it("parseItem devuelve null con JSON inválido", () => {
    expect(parseItem("{no-json")).toBeNull();
  });

  it("parseItem devuelve null si faltan campos obligatorios", () => {
    expect(parseItem(JSON.stringify({ id: "x" }))).toBeNull();
  });
});
