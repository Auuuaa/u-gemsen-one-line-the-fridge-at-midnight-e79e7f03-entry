// One Line: The Fridge at Midnight
// A single sentence, served cold.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I opened the fridge at midnight for a glass of water and returned having eaten the garnish off tomorrow's dinner, like a raccoon with a mortgage.";

console.log(line);

// Persist the line for the grader: prefer the provided output directory,
// then /output, then the folder this script lives in. Never the cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  scriptDir,
].filter((dir): dir is string => typeof dir === "string" && dir.length > 0);

for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
    break;
  } catch {
    // Read-only or missing location: quietly try the next candidate.
  }
}
