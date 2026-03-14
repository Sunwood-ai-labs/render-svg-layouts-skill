const fs = require("node:fs/promises");
const path = require("node:path");
const { Resvg } = require("@resvg/resvg-js");

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildDemoCardSvg() {
  const title = "SVG Layout Demo";
  const subtitleLines = [
    "Node.js composes the layout.",
    "@resvg/resvg-js turns it into crisp PNG output.",
  ];
  const stats = [
    { label: "Canvas", value: "1280 x 720" },
    { label: "Style", value: "Deterministic" },
    { label: "Export", value: "1600px PNG" },
  ];

  return `\
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="SVG layout demo card">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f5efe4" />
      <stop offset="100%" stop-color="#efcf9a" />
    </linearGradient>
    <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#111827" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="160%" height="180%">
      <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#7c5d3b" flood-opacity="0.18" />
    </filter>
  </defs>

  <rect width="1280" height="720" rx="40" fill="url(#bg)" />
  <circle cx="1110" cy="128" r="120" fill="#fff7ea" opacity="0.6" />
  <circle cx="120" cy="630" r="90" fill="#ffffff" opacity="0.28" />

  <rect x="70" y="56" width="250" height="48" rx="24" fill="#ffffff" opacity="0.82" />
  <text x="104" y="88" font-family="'Yu Gothic UI','Meiryo','Segoe UI',sans-serif" font-size="22" font-weight="700" fill="#111827">Render SVG Layouts</text>

  <rect x="70" y="128" width="1140" height="520" rx="34" fill="#fffdf9" stroke="#eadfcd" stroke-width="2" filter="url(#shadow)" />
  <rect x="104" y="172" width="680" height="256" rx="28" fill="url(#card)" />

  <text x="148" y="260" font-family="'Yu Gothic UI','Meiryo','Segoe UI',sans-serif" font-size="64" font-weight="800" fill="#f8fafc">${escapeXml(
    title
  )}</text>
  ${subtitleLines
    .map(
      (line, index) => `
  <text x="148" y="${318 + index * 42}" font-family="'Yu Gothic UI','Meiryo','Segoe UI',sans-serif" font-size="28" font-weight="500" fill="#dbe4ee">${escapeXml(
        line
      )}</text>`
    )
    .join("")}

  <rect x="104" y="472" width="320" height="118" rx="24" fill="#f7efe2" stroke="#eadfcd" stroke-width="2" />
  <rect x="448" y="472" width="320" height="118" rx="24" fill="#ffffff" stroke="#eadfcd" stroke-width="2" />
  <rect x="792" y="472" width="320" height="118" rx="24" fill="#f7efe2" stroke="#eadfcd" stroke-width="2" />

  ${stats
    .map((stat, index) => {
      const cardX = 104 + index * 344;
      return `
  <text x="${cardX + 32}" y="516" font-family="'Yu Gothic UI','Meiryo','Segoe UI',sans-serif" font-size="22" font-weight="700" fill="#7a5a3d">${escapeXml(
        stat.label
      )}</text>
  <text x="${cardX + 32}" y="566" font-family="'Yu Gothic UI','Meiryo','Segoe UI',sans-serif" font-size="38" font-weight="800" fill="#111827">${escapeXml(
        stat.value
      )}</text>`;
    })
    .join("")}
</svg>`;
}

async function main() {
  const outputDir = path.resolve(process.cwd(), "outputs");
  const svgFile = path.join(outputDir, "demo-card.svg");
  const pngFile = path.join(outputDir, "demo-card.png");
  const svg = buildDemoCardSvg();

  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(svgFile, svg, "utf8");

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: "width",
      value: 1600,
    },
  });
  const rendered = resvg.render();
  await fs.writeFile(pngFile, rendered.asPng());

  console.log(
    JSON.stringify(
      {
        svgFile,
        pngFile,
        svgWidth: resvg.width,
        svgHeight: resvg.height,
        pngWidth: rendered.width,
        pngHeight: rendered.height,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
