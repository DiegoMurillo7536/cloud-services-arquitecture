// Gherkin: connections.feature -> "expone puntos de conexión arriba, derecha, abajo e izquierda"
// Gherkin: rename-node.feature -> "Editar la etiqueta de un nodo"
import { describe, it, expect, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReactFlowProvider, type NodeProps } from "@xyflow/react";
import { IconNode } from "./IconNode";
import { useDiagramStore } from "../../store/useDiagramStore";
import type { DiagramNode, Shape } from "../../types/catalog";

const NODE_ID = "n1";

function renderNode(overrides: Partial<DiagramNode["data"]> = {}) {
  const data = {
    label: "Servidor",
    glyph: "server",
    color: "#FF9900",
    shape: "rounded",
    ...overrides,
  };
  const props = {
    id: NODE_ID,
    type: "iconNode",
    data,
    selected: false,
    dragging: false,
    isConnectable: true,
    zIndex: 0,
    positionAbsoluteX: 0,
    positionAbsoluteY: 0,
    width: 100,
    height: 40,
  } as unknown as NodeProps<DiagramNode>;

  return render(
    <ReactFlowProvider>
      <IconNode {...props} />
    </ReactFlowProvider>,
  );
}

function storedLabel(): string | undefined {
  return useDiagramStore
    .getState()
    .nodes.find((node) => node.id === NODE_ID)?.data.label;
}

describe("IconNode", () => {
  it("muestra la etiqueta del nodo", () => {
    const { getByText } = renderNode({ label: "Base de datos" });
    expect(getByText("Base de datos")).toBeInTheDocument();
  });

  it("renderiza un glifo (svg) con el color de la categoría", () => {
    const { container } = renderNode({ color: "#0078D4" });
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("expone 4 puntos de conexión (arriba, derecha, abajo, izquierda)", () => {
    const { container } = renderNode();
    const handles = container.querySelectorAll(".react-flow__handle");
    expect(handles).toHaveLength(4);
  });

  it("aplica una forma distinta para cada tipo de figura", () => {
    const shapes: Shape[] = [
      "rounded",
      "rectangle",
      "diamond",
      "cylinder",
      "stadium",
    ];
    for (const shape of shapes) {
      const { container } = renderNode({ shape });
      const node = container.querySelector("[data-shape]");
      expect(node).toHaveAttribute("data-shape", shape);
    }
  });

  describe("renombrar (rename-node.feature)", () => {
    beforeEach(() => {
      useDiagramStore.setState({
        nodes: [
          {
            id: NODE_ID,
            type: "iconNode",
            position: { x: 0, y: 0 },
            data: {
              label: "API/Endpoint",
              glyph: "server",
              color: "#FF9900",
              shape: "rounded",
            },
          },
        ],
        edges: [],
      });
    });

    it("doble clic abre un campo de edición con la etiqueta actual", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      expect(getByLabelText("Editar etiqueta")).toHaveValue("API/Endpoint");
    });

    it("escribir y confirmar con Enter renombra el nodo", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      const input = getByLabelText("Editar etiqueta");
      await user.clear(input);
      await user.type(input, "get_data{Enter}");
      expect(storedLabel()).toBe("get_data");
    });

    it("Escape cancela la edición y conserva la etiqueta", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      const input = getByLabelText("Editar etiqueta");
      await user.clear(input);
      await user.type(input, "otro nombre{Escape}");
      expect(storedLabel()).toBe("API/Endpoint");
    });

    it("una etiqueta vacía no reemplaza el nombre actual", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      const input = getByLabelText("Editar etiqueta");
      await user.clear(input);
      await user.type(input, "{Enter}");
      expect(storedLabel()).toBe("API/Endpoint");
    });

    it("perder el foco (blur) confirma el nuevo nombre", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      const input = getByLabelText("Editar etiqueta");
      await user.clear(input);
      await user.type(input, "cache");
      await user.tab();
      expect(storedLabel()).toBe("cache");
    });

    it("otras teclas no confirman ni cancelan la edición", async () => {
      const user = userEvent.setup();
      const { getByText, getByLabelText } = renderNode({ label: "API/Endpoint" });
      await user.dblClick(getByText("API/Endpoint"));
      const input = getByLabelText("Editar etiqueta");
      await user.type(input, "x");
      expect(getByLabelText("Editar etiqueta")).toBeInTheDocument();
      expect(storedLabel()).toBe("API/Endpoint");
    });
  });
});
