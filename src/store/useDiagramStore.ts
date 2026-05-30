import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  MarkerType,
  type Connection,
  type Edge,
  type EdgeChange,
  type NodeChange,
} from "@xyflow/react";
import type { DiagramNode } from "../types/catalog";

/** Snapshot of a diagram, used for import/export and persistence. */
export interface DiagramSnapshot {
  nodes: DiagramNode[];
  edges: Edge[];
}

export interface DiagramState extends DiagramSnapshot {
  onNodesChange: (changes: NodeChange<DiagramNode>[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: DiagramNode) => void;
  renameNode: (id: string, label: string) => void;
  setDiagram: (snapshot: DiagramSnapshot) => void;
  clear: () => void;
}

export const STORAGE_KEY = "archcanvas-diagram";

export const useDiagramStore = create<DiagramState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      onNodesChange: (changes) =>
        set({ nodes: applyNodeChanges(changes, get().nodes) }),
      onEdgesChange: (changes) =>
        set({ edges: applyEdgeChanges(changes, get().edges) }),
      onConnect: (connection) =>
        set({
          edges: addEdge(
            { ...connection, markerEnd: { type: MarkerType.ArrowClosed } },
            get().edges,
          ),
        }),
      addNode: (node) => set({ nodes: [...get().nodes, node] }),
      renameNode: (id, label) =>
        set({
          nodes: get().nodes.map((node) =>
            node.id === id
              ? { ...node, data: { ...node.data, label } }
              : node,
          ),
        }),
      setDiagram: (snapshot) =>
        set({ nodes: snapshot.nodes, edges: snapshot.edges }),
      clear: () => set({ nodes: [], edges: [] }),
    }),
    { name: STORAGE_KEY },
  ),
);
