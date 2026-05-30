import type { Edge } from "@xyflow/react";
import type { DiagramSnapshot } from "../store/useDiagramStore";
import type { DiagramNode } from "../types/catalog";

/** Raised when an imported diagram cannot be parsed or validated. */
export class DiagramParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DiagramParseError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isDiagramNode(value: unknown): value is DiagramNode {
  return isRecord(value) && typeof value.id === "string" && isRecord(value.data);
}

/**
 * Parses and validates a diagram exported as JSON. Throws DiagramParseError
 * with a human-readable message when the payload is not a valid diagram.
 */
export function parseDiagram(raw: string): DiagramSnapshot {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new DiagramParseError("El contenido no es un JSON válido.");
  }

  if (!isRecord(parsed)) {
    throw new DiagramParseError("El diagrama debe ser un objeto.");
  }

  const { nodes, edges } = parsed;
  if (!Array.isArray(nodes) || !Array.isArray(edges)) {
    throw new DiagramParseError(
      "El diagrama debe incluir las listas de nodos y aristas.",
    );
  }

  if (!nodes.every(isDiagramNode)) {
    throw new DiagramParseError("Hay nodos con un formato inválido.");
  }

  return { nodes: nodes as DiagramNode[], edges: edges as Edge[] };
}
