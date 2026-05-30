import { PALETTE } from "./palette";
import type { GlyphName } from "./glyphs";
import type {
  CatalogCategory,
  CatalogItem,
  Provider,
  Shape,
} from "../types/catalog";

interface ItemSeed {
  id: string;
  label: string;
  glyph: GlyphName;
  shape?: Shape;
}

/** Builds a category, applying the category color to every item. */
function buildCategory(
  id: Provider,
  label: string,
  seeds: ItemSeed[],
): CatalogCategory {
  const items: CatalogItem[] = seeds.map((seed) => ({
    id: seed.id,
    label: seed.label,
    glyph: seed.glyph,
    color: PALETTE[id],
    provider: id,
    shape: seed.shape ?? "rounded",
  }));
  return { id, label, items };
}

export const CATALOG: CatalogCategory[] = [
  buildCategory("aws", "AWS", [
    { id: "aws-compute", label: "EC2 / Cómputo", glyph: "cpu" },
    { id: "aws-storage", label: "S3 / Almacenamiento", glyph: "storage" },
    { id: "aws-database", label: "RDS / Base de datos", glyph: "database" },
  ]),
  buildCategory("azure", "Azure", [
    { id: "azure-compute", label: "VM / Cómputo", glyph: "cpu" },
    { id: "azure-storage", label: "Blob / Almacenamiento", glyph: "storage" },
    { id: "azure-database", label: "SQL / Base de datos", glyph: "database" },
  ]),
  buildCategory("gcp", "Google Cloud", [
    { id: "gcp-compute", label: "Compute Engine", glyph: "cpu" },
    { id: "gcp-storage", label: "Cloud Storage", glyph: "storage" },
    { id: "gcp-database", label: "Cloud SQL", glyph: "database" },
  ]),
  buildCategory("agnostic", "Agnósticos", [
    { id: "server", label: "Servidor", glyph: "server" },
    { id: "database", label: "Base de datos", glyph: "database", shape: "cylinder" },
    { id: "api", label: "API / Endpoint", glyph: "api" },
    { id: "user", label: "Usuario", glyph: "user" },
    { id: "gear", label: "Servicio / Engranaje", glyph: "gear" },
  ]),
  buildCategory("flow", "Figuras de flujo", [
    { id: "process", label: "Proceso", glyph: "process", shape: "rectangle" },
    { id: "decision", label: "Decisión", glyph: "decision", shape: "diamond" },
    { id: "data", label: "Datos", glyph: "data", shape: "cylinder" },
    { id: "terminator", label: "Inicio / Fin", glyph: "terminator", shape: "stadium" },
  ]),
];
