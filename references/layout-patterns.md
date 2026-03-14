# Layout Patterns

## Use This Reference For

- Social cards
- Thumbnails
- Tables rendered from structured data
- Quote cards
- Stat dashboards
- Badges and callout images

## Practical Defaults

- Start from a fixed canvas such as `1280x670`, `1200x630`, or `1600x900`.
- Define one theme object for colors instead of scattering hex values.
- Use 2 to 4 visual layers: canvas, card, internal panels, text.
- Reserve the strongest contrast for the title and one numeric emphasis zone.
- Export at `1600px` width or higher when the destination will scale the image down.

## SVG Building Tips

- Escape XML characters in any dynamic text.
- Use `<defs>` for gradients and shadows once, then reuse them.
- Prefer `rx` on cards and panels to avoid harsh edges.
- Keep alignment deterministic with explicit `x`, `y`, `text-anchor`, and known font sizes.
- Estimate text width when you need chips, pills, or dynamic panel widths.

## Table Styling Tips

- Use a dark header bar plus lighter row cards for hierarchy.
- Make the first column slightly bolder because readers scan labels first.
- Emphasize right-aligned numeric columns with a stronger color or weight.
- Add spacing between rows instead of dense full-grid borders when aiming for a modern look.

## Thumbnail Styling Tips

- Build a clear focal area before adding decorative shapes.
- Use one badge or chip near the top to frame the context.
- Keep the subtitle lighter and smaller than the main title.
- Add only one or two accent shapes; too many ornaments make code-built images feel noisy.
