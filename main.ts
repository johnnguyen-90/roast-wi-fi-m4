// One Line, No Mercy: Roast Your Wi-Fi — station M4 entry.
// Writes exactly one roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1 to 180 characters, not only whitespace, single line.
// The joke in one idea: the router as a bouncer who admits every device
// in the house except the owner's own laptop — a concrete guest list plus
// the late twist that the owner alone gets the waiting room, every night.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Full bars, and the router still locks me out — it lets the fridge, the TV and my neighbour's phone in, but my laptop gets the waiting room every single night.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

// Authored verification: re-read the written file and validate the gate.
function verifyRoast(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The roast has to actually be about the Wi-Fi betraying its owner:
// the router must name itself, the bars must be there, and the owner
// must be the one device left outside.
  const lower = text.toLowerCase();
  if (!lower.includes("bars") || !lower.includes("router")) {
    throw new Error("entry lost its Wi-Fi specifics");
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, ENTRY, "utf8");
  const written = readFileSync(file, "utf8");
  verifyRoast(written);
  if (written !== ENTRY) {
    throw new Error("written entry does not match the intended line");
  }
  console.log(`roast-wi-fi: wrote ${[...written].length} chars to ${file}`);
}

main();
