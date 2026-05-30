// Gherkin: export.feature -> "Exportar a JSON / PNG / SVG"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { toPng, toSvg } from "html-to-image";
import {
  isExportableNode,
  snapshotToJson,
  triggerDownload,
  downloadJson,
  downloadPng,
  downloadSvg,
} from "./export";
import type { DiagramSnapshot } from "../store/useDiagramStore";
import type { DiagramNode } from "../types/catalog";

vi.mock("html-to-image", () => ({
  toPng: vi.fn().mockResolvedValue("data:image/png;base64,AAA"),
  toSvg: vi.fn().mockResolvedValue("data:image/svg+xml,BBB"),
}));

const node: DiagramNode = {
  id: "a",
  type: "iconNode",
  position: { x: 0, y: 0 },
  data: { label: "A", glyph: "server", color: "#000000", shape: "rounded" },
};
const snapshot: DiagramSnapshot = { nodes: [node], edges: [] };

function stubAnchor() {
  const click = vi.fn();
  const anchor = document.createElement("a");
  anchor.click = click;
  vi.spyOn(document, "createElement").mockReturnValue(anchor);
  return { anchor, click };
}

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("isExportableNode", () => {
  it("excluye los controles y el minimapa", () => {
    const controls = document.createElement("div");
    controls.className = "react-flow__controls";
    expect(isExportableNode(controls)).toBe(false);
  });

  it("incluye los nodos del diagrama", () => {
    const el = document.createElement("div");
    el.className = "react-flow__node";
    expect(isExportableNode(el)).toBe(true);
  });

  it("trata un className no textual como exportable", () => {
    expect(
      isExportableNode({ className: 123 } as unknown as HTMLElement),
    ).toBe(true);
  });
});

describe("snapshotToJson", () => {
  it("serializa nodos y aristas", () => {
    const json = snapshotToJson(snapshot);
    expect(JSON.parse(json)).toEqual({ nodes: [node], edges: [] });
  });
});

describe("triggerDownload", () => {
  it("crea un enlace de descarga y lo activa", () => {
    const { anchor, click } = stubAnchor();
    triggerDownload("data:text/plain,x", "archivo.txt");
    expect(anchor.download).toBe("archivo.txt");
    expect(anchor.href).toContain("data:text/plain,x");
    expect(click).toHaveBeenCalledOnce();
  });
});

describe("downloadJson", () => {
  it("descarga el diagrama como JSON", () => {
    const { anchor, click } = stubAnchor();
    downloadJson(snapshot, "diagrama.json");
    expect(anchor.download).toBe("diagrama.json");
    expect(decodeURIComponent(anchor.href)).toContain("\"label\": \"A\"");
    expect(click).toHaveBeenCalledOnce();
  });
});

describe("downloadPng / downloadSvg", () => {
  it("exporta a PNG y dispara la descarga", async () => {
    const element = document.createElement("div");
    const { anchor, click } = stubAnchor();
    await downloadPng(element, "diagrama.png");
    expect(toPng).toHaveBeenCalledWith(element, expect.any(Object));
    expect(anchor.download).toBe("diagrama.png");
    expect(click).toHaveBeenCalledOnce();
  });

  it("exporta a SVG y dispara la descarga", async () => {
    const element = document.createElement("div");
    const { anchor, click } = stubAnchor();
    await downloadSvg(element, "diagrama.svg");
    expect(toSvg).toHaveBeenCalledWith(element, expect.any(Object));
    expect(anchor.download).toBe("diagrama.svg");
    expect(click).toHaveBeenCalledOnce();
  });
});
