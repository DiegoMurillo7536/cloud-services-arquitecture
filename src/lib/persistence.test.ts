// Gherkin: export.feature -> "Importar desde JSON válido / inválido"
import { describe, it, expect } from "vitest";
import { parseDiagram, DiagramParseError } from "./persistence";

const validNode = {
  id: "a",
  type: "iconNode",
  position: { x: 0, y: 0 },
  data: { label: "A", glyph: "server", color: "#000000", shape: "rounded" },
};

describe("parseDiagram", () => {
  it("acepta un diagrama válido", () => {
    const snapshot = parseDiagram(
      JSON.stringify({ nodes: [validNode], edges: [] }),
    );
    expect(snapshot.nodes).toHaveLength(1);
    expect(snapshot.edges).toHaveLength(0);
  });

  it("lanza error con JSON inválido", () => {
    expect(() => parseDiagram("{nope")).toThrow(DiagramParseError);
  });

  it("lanza error cuando el valor es null", () => {
    expect(() => parseDiagram("null")).toThrow(DiagramParseError);
  });

  it("lanza error cuando el valor es un número", () => {
    expect(() => parseDiagram("42")).toThrow(DiagramParseError);
  });

  it("lanza error cuando faltan las listas nodes/edges", () => {
    expect(() =>
      parseDiagram(JSON.stringify({ nodes: 1, edges: [] })),
    ).toThrow(DiagramParseError);
  });

  it("lanza error cuando un nodo no es un objeto", () => {
    expect(() =>
      parseDiagram(JSON.stringify({ nodes: ["x"], edges: [] })),
    ).toThrow(/inválido/);
  });

  it("lanza error cuando un nodo no tiene id", () => {
    expect(() =>
      parseDiagram(JSON.stringify({ nodes: [{ data: {} }], edges: [] })),
    ).toThrow(DiagramParseError);
  });

  it("lanza error cuando un nodo no tiene data", () => {
    expect(() =>
      parseDiagram(JSON.stringify({ nodes: [{ id: "a" }], edges: [] })),
    ).toThrow(DiagramParseError);
  });
});
