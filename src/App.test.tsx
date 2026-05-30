// Integración: el layout reúne catálogo, lienzo y barra de herramientas
import { describe, it, expect, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { App } from "./App";
import { useDiagramStore } from "./store/useDiagramStore";

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    useDiagramStore.setState({ nodes: [], edges: [] });
  });

  it("muestra el catálogo, el lienzo y la barra de herramientas", () => {
    const { getByLabelText, getByTestId, getByText } = render(<App />);
    expect(getByLabelText("Catálogo de iconos")).toBeInTheDocument();
    expect(getByTestId("canvas")).toBeInTheDocument();
    expect(getByText("Exportar JSON")).toBeInTheDocument();
  });
});
