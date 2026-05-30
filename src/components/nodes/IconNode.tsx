import { useState, type KeyboardEvent } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { GLYPHS } from "../../data/glyphs";
import { useDiagramStore } from "../../store/useDiagramStore";
import type { DiagramNode, Shape } from "../../types/catalog";

const HANDLE_POSITIONS: Position[] = [
  Position.Top,
  Position.Right,
  Position.Bottom,
  Position.Left,
];

/** Tailwind classes that give each flowchart figure its silhouette. */
const SHAPE_CLASS: Record<Shape, string> = {
  rounded: "rounded-lg",
  rectangle: "rounded-none",
  diamond: "rounded-md [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]",
  cylinder: "rounded-[28px/14px]",
  stadium: "rounded-full",
};

export function IconNode({ id, data }: NodeProps<DiagramNode>) {
  const Glyph = GLYPHS[data.glyph];
  const renameNode = useDiagramStore((state) => state.renameNode);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data.label);

  const startEditing = () => {
    setDraft(data.label);
    setEditing(true);
  };

  const commit = () => {
    const next = draft.trim();
    if (next) {
      renameNode(id, next);
    }
    setEditing(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === "Enter") {
      commit();
    } else if (event.key === "Escape") {
      setEditing(false);
    }
  };

  return (
    <div
      data-shape={data.shape}
      className={`flex min-w-28 items-center gap-2 border-2 bg-white px-3 py-2 shadow-sm ${SHAPE_CLASS[data.shape]}`}
      style={{ borderColor: data.color }}
    >
      {HANDLE_POSITIONS.map((position) => (
        <Handle
          key={position}
          id={position}
          type="source"
          position={position}
          className="!h-2 !w-2 !border-white"
          style={{ background: data.color }}
        />
      ))}
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-white"
        style={{ background: data.color }}
      >
        <Glyph size={16} aria-hidden />
      </span>
      {editing ? (
        <input
          autoFocus
          aria-label="Editar etiqueta"
          className="nodrag w-28 rounded border border-slate-300 px-1 text-sm font-medium text-slate-700 outline-none"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={onKeyDown}
        />
      ) : (
        <span
          className="cursor-text text-sm font-medium text-slate-700"
          title="Doble clic para renombrar"
          onDoubleClick={startEditing}
        >
          {data.label}
        </span>
      )}
    </div>
  );
}
