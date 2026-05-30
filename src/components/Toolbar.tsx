import type { ChangeEvent } from "react";
import { useDiagramStore } from "../store/useDiagramStore";
import { downloadJson, downloadPng, downloadSvg } from "../lib/export";
import { parseDiagram } from "../lib/persistence";

const FLOW_VIEWPORT_SELECTOR = ".react-flow__viewport";

export function Toolbar() {
  const nodes = useDiagramStore((state) => state.nodes);
  const edges = useDiagramStore((state) => state.edges);
  const setDiagram = useDiagramStore((state) => state.setDiagram);
  const clear = useDiagramStore((state) => state.clear);

  const exportImage = async (format: "png" | "svg") => {
    const element = document.querySelector<HTMLElement>(FLOW_VIEWPORT_SELECTOR);
    if (!element) {
      return;
    }
    if (format === "png") {
      await downloadPng(element, "diagrama.png");
    } else {
      await downloadSvg(element, "diagrama.svg");
    }
  };

  const importFromFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files![0];
    if (!file) {
      return;
    }
    const text = await file.text();
    try {
      setDiagram(parseDiagram(text));
    } catch (error) {
      window.alert((error as Error).message);
    } finally {
      input.value = "";
    }
  };

  const buttonClass =
    "rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100";

  return (
    <div className="absolute right-3 top-3 z-10 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white/90 p-2 shadow backdrop-blur">
      <button type="button" className={buttonClass} onClick={() => downloadJson({ nodes, edges }, "diagrama.json")}>
        Exportar JSON
      </button>
      <button type="button" className={buttonClass} onClick={() => exportImage("png")}>
        Exportar PNG
      </button>
      <button type="button" className={buttonClass} onClick={() => exportImage("svg")}>
        Exportar SVG
      </button>
      <label className={`${buttonClass} cursor-pointer`}>
        Importar JSON
        <input
          type="file"
          accept="application/json"
          className="hidden"
          onChange={importFromFile}
        />
      </label>
      <button type="button" className={buttonClass} onClick={clear}>
        Limpiar
      </button>
    </div>
  );
}
