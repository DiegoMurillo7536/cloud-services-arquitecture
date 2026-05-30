import type { Node } from "@xyflow/react";
import type { GlyphName } from "../data/glyphs";

/** Category/provider an icon belongs to. Drives the node color. */
export type Provider = "aws" | "azure" | "gcp" | "agnostic" | "flow";

/** Visual shape of a node, used by flowchart figures. */
export type Shape = "rounded" | "rectangle" | "diamond" | "cylinder" | "stadium";

/** Data carried by every node rendered on the canvas. */
export interface IconNodeData extends Record<string, unknown> {
  label: string;
  glyph: GlyphName;
  color: string;
  shape: Shape;
}

/** Strongly typed React Flow node for this app. */
export type DiagramNode = Node<IconNodeData, "iconNode">;

/** An entry in the sidebar catalog the user can drag onto the canvas. */
export interface CatalogItem {
  id: string;
  label: string;
  glyph: GlyphName;
  color: string;
  provider: Provider;
  shape: Shape;
}

/** A named group of catalog items shown collapsed in the sidebar. */
export interface CatalogCategory {
  id: Provider;
  label: string;
  items: CatalogItem[];
}
