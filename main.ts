import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) {
  throw new Error(`No .in file in ${inputDir}`);
}

function swapAdjacent(line) {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
}

const text = readFileSync(join(inputDir, inputName), "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) {
  lines.pop();
}

const result = lines.map(swapAdjacent).join("\n") + "\n";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.replace(/\.in$/, ".out")), result);
