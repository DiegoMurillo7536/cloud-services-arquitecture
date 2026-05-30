import type { DragEvent } from "react";
import { CATALOG } from "../data/catalog";
import { GLYPHS } from "../data/glyphs";
import { DRAG_MIME, serializeItem } from "../lib/dnd";
import type { CatalogItem } from "../types/catalog";

function handleDragStart(event: DragEvent<HTMLButtonElement>, item: CatalogItem) {
  event.dataTransfer.setData(DRAG_MIME, serializeItem(item));
  event.dataTransfer.effectAllowed = "move";
}

export function Sidebar() {
  return (
    <aside
      aria-label="Catálogo de iconos"
      className="flex h-full w-64 shrink-0 flex-col gap-4 overflow-y-auto border-r border-slate-200 bg-white p-4"
    >
      <header>
        <h1 className="text-lg font-bold text-slate-800">ArchCanvas</h1>
        <p className="text-xs text-slate-500">
          Arrastra iconos al lienzo para diseñar tu arquitectura.
        </p>
      </header>

      {CATALOG.map((category) => (
        <section key={category.id} className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {category.label}
          </h2>
          <ul className="flex flex-col gap-1.5">
            {category.items.map((item) => {
              const Glyph = GLYPHS[item.glyph];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    draggable
                    onDragStart={(event) => handleDragStart(event, item)}
                    className="flex w-full cursor-grab items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-left text-sm text-slate-700 transition hover:bg-slate-100 active:cursor-grabbing"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-white"
                      style={{ background: item.color }}
                    >
                      <Glyph size={14} aria-hidden />
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </aside>
  );
}
