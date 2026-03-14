---
name: render-svg-layouts
description: Generate deterministic visual assets in Node.js by composing SVG layouts and rendering them to PNG with @resvg/resvg-js. Use when Codex needs to build thumbnails, social cards, tables, banners, stat cards, quote cards, badges, or any crisp image that should come from code instead of screenshots or AI image generation.
---

# Render SVG Layouts

Use `D:\Prj\render-svg-layouts-skill` as the working repo for this workflow.

## Quick Start

1. Work from `D:\Prj\render-svg-layouts-skill`.
2. Install dependencies:

```powershell
npm install
```

3. Run the included demo:

```powershell
npm run demo:card
```

## Core Workflow

1. Decide the target canvas size first.
2. Build the SVG in Node.js with template strings and small helper functions.
3. Escape dynamic text before placing it into XML.
4. Use gradients, rounded rectangles, shadows, and clear type hierarchy instead of flat default shapes.
5. Render the SVG into PNG with `@resvg/resvg-js`.
6. Prefer a larger export width such as `1600` when the image will later be scaled down in another UI.

## Reusable Files

- `scripts/render-svg-to-png.js`
  Convert an SVG file into PNG. Use it when you already have an SVG and only need raster output.
- `scripts/build-demo-card.js`
  End-to-end example that generates the SVG layout in Node.js and writes both `.svg` and `.png`.
- `references/layout-patterns.md`
  Read this when you need practical layout and typography heuristics for cards, tables, and thumbnails.

## Common Commands

Render an existing SVG file:

```powershell
node .\scripts\render-svg-to-png.js --input .\outputs\demo-card.svg --output .\outputs\demo-card.png --width 1600
```

Build a fresh example card from code:

```powershell
node .\scripts\build-demo-card.js
```

## Rules

- Prefer SVG layout code over browser screenshots when the image is deterministic.
- Keep the layout self-contained in code so it can be regenerated exactly.
- Use semantic constants for theme colors, spacing, and font sizes.
- Export at higher resolution when the destination UI will shrink the image.
- Avoid relying on CSS layout engines; use SVG primitives directly.
