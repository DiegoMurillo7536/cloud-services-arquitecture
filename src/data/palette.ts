/**
 * Fixed icon palette: at most 5 colors, one per category/provider.
 * No icon in the catalog may use a color outside this object.
 */
export const PALETTE = {
  aws: "#FF9900",
  azure: "#0078D4",
  gcp: "#EA4335",
  agnostic: "#64748B",
  flow: "#7C3AED",
} as const;

export type PaletteKey = keyof typeof PALETTE;

export const PALETTE_KEYS = Object.keys(PALETTE) as PaletteKey[];
