// Gherkin: connections.feature / persistence.feature
import { describe, it, expect, beforeEach } from "vitest";
import { MarkerType, type Edge } from "@xyflow/react";
import { useDiagramStore, STORAGE_KEY } from "./useDiagramStore";
import type { DiagramNode } from "../types/catalog";

function makeNode(id: string): DiagramNode {
  return {
    id,
    type: "iconNode",
    position: { x: 0, y: 0 },
    data: { label: id, glyph: "server", color: "#000000", shape: "rounded" },
  };
}

describe("useDiagramStore", () => {
  beforeEach(() => {
    localStorage.clear();
    useDiagramStore.setState({ nodes: [], edges: [] });
  });

  it("addNode agrega un nodo al estado", () => {
    useDiagramStore.getState().addNode(makeNode("a"));
    expect(useDiagramStore.getState().nodes).toHaveLength(1);
    expect(useDiagramStore.getState().nodes[0].data.label).toBe("a");
  });

  it("renameNode cambia la etiqueta solo del nodo indicado", () => {
    useDiagramStore.setState({ nodes: [makeNode("a"), makeNode("b")] });
    useDiagramStore.getState().renameNode("a", "get_data");
    const { nodes } = useDiagramStore.getState();
    expect(nodes[0].data.label).toBe("get_data");
    expect(nodes[1].data.label).toBe("b");
  });

  it("onConnect crea una arista con punta de flecha", () => {
    useDiagramStore.setState({ nodes: [makeNode("a"), makeNode("b")] });
    useDiagramStore.getState().onConnect({
      source: "a",
      target: "b",
      sourceHandle: null,
      targetHandle: null,
    });
    const { edges } = useDiagramStore.getState();
    expect(edges).toHaveLength(1);
    expect(edges[0].source).toBe("a");
    expect(edges[0].target).toBe("b");
    expect(edges[0].markerEnd).toEqual({ type: MarkerType.ArrowClosed });
  });

  it("onNodesChange aplica cambios de posición", () => {
    useDiagramStore.setState({ nodes: [makeNode("a")] });
    useDiagramStore.getState().onNodesChange([
      { id: "a", type: "position", position: { x: 10, y: 20 } },
    ]);
    expect(useDiagramStore.getState().nodes[0].position).toEqual({ x: 10, y: 20 });
  });

  it("onEdgesChange elimina aristas", () => {
    const edge: Edge = { id: "e1", source: "a", target: "b" };
    useDiagramStore.setState({ nodes: [makeNode("a"), makeNode("b")], edges: [edge] });
    useDiagramStore.getState().onEdgesChange([{ id: "e1", type: "remove" }]);
    expect(useDiagramStore.getState().edges).toHaveLength(0);
  });

  it("setDiagram reemplaza nodos y aristas", () => {
    useDiagramStore.setState({ nodes: [makeNode("old")], edges: [] });
    useDiagramStore.getState().setDiagram({ nodes: [makeNode("new")], edges: [] });
    expect(useDiagramStore.getState().nodes).toHaveLength(1);
    expect(useDiagramStore.getState().nodes[0].id).toBe("new");
  });

  it("clear vacía nodos y aristas", () => {
    useDiagramStore.setState({
      nodes: [makeNode("a")],
      edges: [{ id: "e", source: "a", target: "a" }],
    });
    useDiagramStore.getState().clear();
    expect(useDiagramStore.getState().nodes).toHaveLength(0);
    expect(useDiagramStore.getState().edges).toHaveLength(0);
  });

  it("persiste el diagrama en localStorage", () => {
    useDiagramStore.getState().addNode(makeNode("persisted"));
    expect(localStorage.getItem(STORAGE_KEY)).toContain("persisted");
  });
});
