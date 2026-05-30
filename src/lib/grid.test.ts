// Gherkin: snap-to-grid.feature -> "Una posición se ajusta al punto más cercano"
import { describe, it, expect } from "vitest";
import { GRID_SIZE, SNAP_GRID, snapToGrid, snapPositionToGrid } from "./grid";

describe("grid", () => {
  it("define una cuadrícula de 16 px", () => {
    expect(GRID_SIZE).toBe(16);
    expect(SNAP_GRID).toEqual([16, 16]);
  });

  it("ajusta un valor al múltiplo más cercano", () => {
    expect(snapToGrid(20)).toBe(16);
    expect(snapToGrid(30)).toBe(32);
  });

  it("ajusta una posición completa (20, 30) -> (16, 32)", () => {
    expect(snapPositionToGrid({ x: 20, y: 30 })).toEqual({ x: 16, y: 32 });
  });

  it("acepta un tamaño de cuadrícula personalizado", () => {
    expect(snapToGrid(12, 10)).toBe(10);
    expect(snapPositionToGrid({ x: 12, y: 7 }, 10)).toEqual({ x: 10, y: 10 });
  });
});
