import type { CatalogItem, DiagramNode, IconNodeData } from "../types/catalog";

/** MIME type used to carry a catalog item through a native drag operation. */
export const DRAG_MIME = "application/archcanvas-item";

let sequence = 0;

/** Returns a process-unique node id. */
export function createNodeId(): string {
  sequence += 1;
  return `node-${sequence}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Extracts the visual fields a node needs from a catalog item. */
export function itemToNodeData(item: CatalogItem): IconNodeData {
  return {
    label: item.label,
    glyph: item.glyph,
    color: item.color,
    shape: item.shape,
  };
}

/** Builds a diagram node from a catalog item at a flow position. */
export function createNodeFromItem(
  item: CatalogItem,
  position: { x: number; y: number },
  id: string = createNodeId(),
): DiagramNode {
  return { id, type: "iconNode", position, data: itemToNodeData(item) };
}

/** Serializes a catalog item for `dataTransfer`. */
export function serializeItem(item: CatalogItem): string {
  return JSON.stringify(item);
}

/** Parses a catalog item from drag data, returning null when invalid. */
export function parseItem(raw: string): CatalogItem | null {
  if (!raw) {
    return null;
  }
  try {
    const value = JSON.parse(raw) as Partial<CatalogItem>;
    const isValid =
      typeof value.id === "string" &&
      typeof value.label === "string" &&
      typeof value.color === "string" &&
      typeof value.glyph === "string" &&
      typeof value.shape === "string" &&
      typeof value.provider === "string";
    return isValid ? (value as CatalogItem) : null;
  } catch {
    return null;
  }
}
