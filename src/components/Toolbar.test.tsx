// Gherkin: export.feature / persistence.feature
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { Toolbar } from "./Toolbar";
import { downloadJson, downloadPng, downloadSvg } from "../lib/export";
import { useDiagramStore } from "../store/useDiagramStore";
import type { DiagramNode } from "../types/catalog";

vi.mock("../lib/export", () => ({
  downloadJson: vi.fn(),
  downloadPng: vi.fn(),
  downloadSvg: vi.fn(),
}));

const node: DiagramNode = {
  id: "a",
  type: "iconNode",
  position: { x: 0, y: 0 },
  data: { label: "A", glyph: "server", color: "#000000", shape: "rounded" },
};

function fileInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>("input[type=file]")!;
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  useDiagramStore.setState({ nodes: [], edges: [] });
});

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Toolbar", () => {
  it("exporta el diagrama a JSON con el estado actual", () => {
    useDiagramStore.setState({ nodes: [node], edges: [] });
    const { getByText } = render(<Toolbar />);
    fireEvent.click(getByText("Exportar JSON"));
    expect(downloadJson).toHaveBeenCalledWith(
      { nodes: [node], edges: [] },
      "diagrama.json",
    );
  });

  it("no exporta imagen si no existe el lienzo en el DOM", () => {
    const { getByText } = render(<Toolbar />);
    fireEvent.click(getByText("Exportar PNG"));
    expect(downloadPng).not.toHaveBeenCalled();
  });

  it("exporta a PNG cuando el lienzo está presente", async () => {
    const viewport = document.createElement("div");
    viewport.className = "react-flow__viewport";
    document.body.appendChild(viewport);
    const { getByText } = render(<Toolbar />);
    fireEvent.click(getByText("Exportar PNG"));
    await waitFor(() => expect(downloadPng).toHaveBeenCalledOnce());
  });

  it("exporta a SVG cuando el lienzo está presente", async () => {
    const viewport = document.createElement("div");
    viewport.className = "react-flow__viewport";
    document.body.appendChild(viewport);
    const { getByText } = render(<Toolbar />);
    fireEvent.click(getByText("Exportar SVG"));
    await waitFor(() => expect(downloadSvg).toHaveBeenCalledOnce());
  });

  it("importa un diagrama desde un JSON válido", async () => {
    const { container } = render(<Toolbar />);
    const json = JSON.stringify({ nodes: [node], edges: [] });
    const file = new File([json], "diagrama.json", {
      type: "application/json",
    });
    fireEvent.change(fileInput(container), { target: { files: [file] } });
    await waitFor(() =>
      expect(useDiagramStore.getState().nodes).toHaveLength(1),
    );
  });

  it("avisa cuando el JSON importado es inválido", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    const { container } = render(<Toolbar />);
    const file = new File(["{bad"], "diagrama.json", {
      type: "application/json",
    });
    fireEvent.change(fileInput(container), { target: { files: [file] } });
    await waitFor(() => expect(alertSpy).toHaveBeenCalledOnce());
    expect(useDiagramStore.getState().nodes).toHaveLength(0);
  });

  it("ignora la importación si no se selecciona archivo", () => {
    const { container } = render(<Toolbar />);
    fireEvent.change(fileInput(container), { target: { files: [] } });
    expect(useDiagramStore.getState().nodes).toHaveLength(0);
  });

  it("limpia el lienzo", () => {
    useDiagramStore.setState({ nodes: [node], edges: [] });
    const { getByText } = render(<Toolbar />);
    fireEvent.click(getByText("Limpiar"));
    expect(useDiagramStore.getState().nodes).toHaveLength(0);
  });
});
