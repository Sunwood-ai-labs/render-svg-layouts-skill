const fs = require("node:fs/promises");
const path = require("node:path");
const { parseArgs } = require("node:util");
const { Resvg } = require("@resvg/resvg-js");

function parseCli() {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      input: {
        type: "string",
        short: "i",
      },
      output: {
        type: "string",
        short: "o",
      },
      width: {
        type: "string",
        short: "w",
      },
    },
  });

  return {
    input: values.input,
    output: values.output,
    width: values.width ? Number(values.width) : null,
  };
}

function resolvePath(inputPath) {
  return path.isAbsolute(inputPath)
    ? inputPath
    : path.resolve(process.cwd(), inputPath);
}

async function main() {
  const options = parseCli();

  if (!options.input || !options.output) {
    throw new Error("Usage: node ./scripts/render-svg-to-png.js --input <svg-file> --output <png-file> [--width 1600]");
  }

  const inputFile = resolvePath(options.input);
  const outputFile = resolvePath(options.output);
  const svg = await fs.readFile(inputFile, "utf8");

  await fs.mkdir(path.dirname(outputFile), { recursive: true });

  const resvg = new Resvg(svg, {
    ...(options.width
      ? {
          fitTo: {
            mode: "width",
            value: options.width,
          },
        }
      : {}),
  });
  const rendered = resvg.render();
  await fs.writeFile(outputFile, rendered.asPng());

  console.log(
    JSON.stringify(
      {
        inputFile,
        outputFile,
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
