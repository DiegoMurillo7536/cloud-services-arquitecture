// Gherkin: canvas-dnd.feature
import { describe, it, expect, beforeEach } from "vitest";
import { render, fireEvent, createEvent } from "@testing-library/react";
import { ReactFlowProvider } from "@xyflow/react";
import { Canvas } from "./Canvas";
import { useDiagramStore } from "../store/useDiagramStore";
import { DRAG_MIME, serializeItem } from "../lib/dnd";
import { CATALOG } from "../data/catalog";

const item = CATALOG[3].items[0]; // "Servidor"

function renderCanvas() {
  return render(
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>,
  );
}

function fakeDataTransfer(payload: string) {
  return {
    dropEffect: "none",
    getData: (type: string) => (type === DRAG_MIME ? payload : ""),
    setData: () => {},
  };
}

describe("Canvas", () => {
  beforeEach(() => {
    localStorage.clear();
    useDiagramStore.setState({ nodes: [], edges: [] });
  });

  it("renderiza el lienzo de React Flow", () => {
    const { getByTestId, container } = renderCanvas();
    expect(getByTestId("canvas")).toBeInTheDocument();
    expect(container.querySelector(".react-flow")).toBeInTheDocument();
  });

  it("soltar un item válido crea un nodo", () => {
    const { getByTestId } = renderCanvas();
    fireEvent.drop(getByTestId("canvas"), {
      dataTransfer: fakeDataTransfer(serializeItem(item)),
      clientX: 200,
      clientY: 150,
    });
    const { nodes } = useDiagramStore.getState();
    expect(nodes).toHaveLength(1);
    expect(nodes[0].data.label).toBe("Servidor");
  });

  it("soltar contenido inválido no crea ningún nodo", () => {
    const { getByTestId } = renderCanvas();
    fireEvent.drop(getByTestId("canvas"), {
      dataTransfer: fakeDataTransfer(""),
      clientX: 10,
      clientY: 10,
    });
    expect(useDiagramStore.getState().nodes).toHaveLength(0);
  });

  it("dragOver habilita el área de soltado (preventDefault)", () => {
    const { getByTestId } = renderCanvas();
    const dataTransfer = fakeDataTransfer("");
    const dragOverEvent = createEvent.dragOver(getByTestId("canvas"), {
      dataTransfer,
    });
    fireEvent(getByTestId("canvas"), dragOverEvent);
    expect(dragOverEvent.defaultPrevented).toBe(true);
  });
});
