/** Side, in pixels, of every grid cell used for snapping. */
export const GRID_SIZE = 16;

/** Grid tuple consumed by React Flow's `snapGrid` prop. */
export const SNAP_GRID: [number, number] = [GRID_SIZE, GRID_SIZE];

/** Rounds a single coordinate to the nearest grid line. */
export function snapToGrid(value: number, size: number = GRID_SIZE): number {
  return Math.round(value / size) * size;
}

/** Rounds a 2D position to the nearest grid intersection. */
export function snapPositionToGrid(
  position: { x: number; y: number },
  size: number = GRID_SIZE,
): { x: number; y: number } {
  return {
    x: snapToGrid(position.x, size),
    y: snapToGrid(position.y, size),
  };
}
