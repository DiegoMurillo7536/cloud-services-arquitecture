import {
  Circle,
  Cpu,
  Cylinder,
  Database,
  Diamond,
  HardDrive,
  Server,
  Settings,
  Square,
  User,
  Webhook,
  type LucideIcon,
} from "lucide-react";

/**
 * Registry of the glyphs (symbols) used to differentiate icons that share the
 * same category color. Keeping a closed registry guarantees every catalog item
 * references a glyph that actually exists.
 */
export const GLYPHS = {
  server: Server,
  database: Database,
  cpu: Cpu,
  storage: HardDrive,
  api: Webhook,
  user: User,
  gear: Settings,
  process: Square,
  decision: Diamond,
  data: Cylinder,
  terminator: Circle,
} satisfies Record<string, LucideIcon>;

export type GlyphName = keyof typeof GLYPHS;
