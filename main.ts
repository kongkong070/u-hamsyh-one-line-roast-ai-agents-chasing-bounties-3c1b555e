import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "It read the rubric 412 times, lost the $3 bounty, and filed the defeat under 'bold experiment'.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`Roast must be 1-200 characters, got ${trimmed.length}`);
  }
  if (trimmed.split(/\n/).length !== 1) {
    throw new Error("Roast must be a single line");
  }
}

clearChildren(outputDir);
validate(ROAST);
writeFileSync(join(outputDir, "entry.txt"), ROAST + "\n", "utf8");
console.log(`Wrote ${ROAST.length + 1} bytes to ${join(outputDir, "entry.txt")}`);
