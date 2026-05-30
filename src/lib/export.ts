import { toPng, toSvg } from "html-to-image";
import type { DiagramSnapshot } from "../store/useDiagramStore";

const EXCLUDED_CLASSES = [
  "react-flow__controls",
  "react-flow__minimap",
  "react-flow__panel",
];

/** Returns false for React Flow chrome (controls, minimap, panels). */
export function isExportableNode(node: HTMLElement): boolean {
  const className = typeof node.className === "string" ? node.className : "";
  return !EXCLUDED_CLASSES.some((excluded) => className.includes(excluded));
}

const IMAGE_OPTIONS = {
  backgroundColor: "#ffffff",
  filter: isExportableNode,
};

/** Serializes a diagram snapshot to pretty-printed JSON. */
export function snapshotToJson(snapshot: DiagramSnapshot): string {
  return JSON.stringify(
    { nodes: snapshot.nodes, edges: snapshot.edges },
    null,
    2,
  );
}

/** Creates a temporary anchor to download a data/URL as a file. */
export function triggerDownload(href: string, filename: string): void {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.click();
}

/** Downloads the diagram as a JSON file. */
export function downloadJson(
  snapshot: DiagramSnapshot,
  filename: string,
): void {
  const href = `data:application/json;charset=utf-8,${encodeURIComponent(
    snapshotToJson(snapshot),
  )}`;
  triggerDownload(href, filename);
}

/** Renders the given element to PNG and downloads it. */
export async function downloadPng(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  triggerDownload(await toPng(element, IMAGE_OPTIONS), filename);
}

/** Renders the given element to SVG and downloads it. */
export async function downloadSvg(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  triggerDownload(await toSvg(element, IMAGE_OPTIONS), filename);
}
