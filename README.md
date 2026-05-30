# ArchCanvas

Herramienta web para diseñar **diagramas de arquitectura de software** con un lienzo
interactivo (drag & drop), catálogo de iconos categorizado por proveedor, conexiones
dinámicas, snap-to-grid, persistencia local y exportación a PNG/SVG/JSON.

---

## Tabla de contenidos

- [Características](#características)
- [Stack tecnológico](#stack-tecnológico)
- [Requisitos previos](#requisitos-previos)
- [Instalación paso a paso](#instalación-paso-a-paso)
- [Cómo usar la aplicación](#cómo-usar-la-aplicación)
- [Cómo funciona internamente](#cómo-funciona-internamente)
- [Iconos y paleta](#iconos-y-paleta)
- [Scripts disponibles](#scripts-disponibles)
- [Pruebas y metodología](#pruebas-y-metodología)
- [Estructura del proyecto](#estructura-del-proyecto)

---

## Características

- **Catálogo de iconos** agrupado por proveedor (AWS, Azure, Google Cloud), elementos
  agnósticos y figuras de flujo.
- **Drag & drop**: arrastra cualquier icono desde la barra lateral al lienzo.
- **Conexiones dinámicas** entre nodos con React Flow.
- **Snap-to-grid**: los nodos se alinean automáticamente a una rejilla.
- **Renombrar nodos** directamente sobre el lienzo.
- **Persistencia local** automática en `localStorage` (tu diagrama sigue ahí al recargar).
- **Exportar / importar**: descarga el diagrama como **JSON**, **PNG** o **SVG**, y vuelve
  a importarlo desde un JSON.
- **Zoom, pan y minimapa** incluidos.

## Stack tecnológico

- **React 19 + TypeScript + Vite**
- **React Flow (`@xyflow/react`)** como motor de diagramas (nodos, conexiones, zoom/pan,
  snap-to-grid, minimapa).
- **Zustand** (con middleware `persist`) para el estado del diagrama en `localStorage`.
- **Tailwind CSS v4** para la interfaz.
- **lucide-react** para los glifos de los iconos.
- **html-to-image** para exportar el lienzo a PNG/SVG.
- **Vitest + React Testing Library** para las pruebas.

## Requisitos previos

- **Node.js 20 o superior** (recomendado LTS).
- **npm 10+** (incluido con Node.js).

Verifica las versiones instaladas:

```bash
node --version
npm --version
```

## Instalación paso a paso

1. **Clona el repositorio**

```bash
git clone https://github.com/DiegoMurillo7536/cloud-services-arquitecture.git
cd cloud-services-arquitecture
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Levanta el servidor de desarrollo**

```bash
npm run dev
```

4. **Abre la aplicación** en el navegador en la URL que muestra Vite
   (por defecto [http://localhost:5173](http://localhost:5173)).

5. *(Opcional)* **Genera el build de producción** y previsualízalo:

```bash
npm run build
npm run preview
```

## Cómo usar la aplicación

1. **Arrastra** un icono desde la barra lateral izquierda hasta el lienzo.
2. **Conecta** dos nodos arrastrando desde el conector de uno hasta el otro.
3. **Renombra** un nodo para etiquetarlo según tu arquitectura.
4. Usa la barra de herramientas (esquina superior derecha) para:
   - **Exportar JSON / PNG / SVG** del diagrama actual.
   - **Importar JSON** de un diagrama previamente guardado.
   - **Limpiar** el lienzo por completo.
5. Tu trabajo se **guarda automáticamente** en el navegador; al recargar, el diagrama se
   restaura desde `localStorage`.

## Cómo funciona internamente

- La barra lateral (`Sidebar`) recorre el **catálogo** (`src/data/catalog.ts`) y serializa
  el item arrastrado mediante un tipo MIME propio (`src/lib/dnd.ts`).
- El **lienzo** (`Canvas`) deserializa el item soltado, calcula la posición con
  snap-to-grid (`src/lib/grid.ts`) y crea el nodo correspondiente.
- El **estado global** (nodos y conexiones) vive en un store de **Zustand**
  (`src/store/useDiagramStore.ts`) que usa el middleware `persist` para sincronizarse con
  `localStorage`.
- La **barra de herramientas** (`Toolbar`) usa utilidades puras (`src/lib/export.ts`,
  `src/lib/persistence.ts`) para exportar/importar el diagrama.
- Cada icono se renderiza con un nodo personalizado (`components/nodes/IconNode`) que aplica
  el color de categoría y el glifo de `lucide-react`.

## Iconos y paleta

Set de iconos propio. Cada icono se distingue por su **color de categoría/proveedor**
(paleta fija en `src/data/palette.ts`) y su **glifo**:

| Categoría        | Color     |
| ---------------- | --------- |
| AWS              | `#FF9900` |
| Azure            | `#0078D4` |
| Google Cloud     | `#EA4335` |
| Agnósticos       | `#64748B` |
| Figuras de flujo | `#7C3AED` |

## Scripts disponibles

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción (chequeo de tipos + Vite)
npm run preview    # previsualizar el build
npm run lint       # análisis estático con ESLint
npm run test       # ejecutar la suite de tests
npm run test:cov   # tests + cobertura (umbral 100%)
```

## Pruebas y metodología

Desarrollo guiado por **TDD** (ciclo RED → GREEN → REFACTOR) con
**Vitest + React Testing Library**. Los escenarios de prueba están documentados en
**Gherkin** dentro de [`features/`](./features):

- `canvas-dnd.feature` — arrastrar y soltar iconos.
- `connections.feature` — crear conexiones entre nodos.
- `snap-to-grid.feature` — alineado a la rejilla.
- `rename-node.feature` — renombrar nodos.
- `persistence.feature` — guardado en `localStorage`.
- `export.feature` — exportar/importar JSON, PNG y SVG.

## Estructura del proyecto

```text
src/
├── types/      # tipos del dominio (catálogo, nodos)
├── data/       # paleta de colores y catálogo de iconos
├── store/      # estado global (Zustand + persist)
├── lib/        # utilidades puras (DnD, export, grid, persistencia)
└── components/ # UI: Sidebar, Canvas, Toolbar, nodes/IconNode
features/       # escenarios de prueba en Gherkin
```
