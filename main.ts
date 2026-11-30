// Programmer Joke v2 — writes one line of programmer comedy to entry.txt.
//
// Angle: a CI pipeline that passes on the first try is immediately suspect.
// The joke lives in joke.txt next to this script; this program only loads it,
// validates it against the competition gate, and writes it out. It never
// writes into its own directory — output goes only to $MAKEFUN_OUTPUT_DIR.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve data files relative to THIS script file, never process.cwd(),
// so the program works no matter where the grader runs it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));

function loadJoke(): string {
  const raw = readFileSync(join(scriptDir, "joke.txt"), "utf8");
  const joke = raw.trim();
  if (joke.length < 1 || joke.length > 140) {
    throw new Error(`joke must be 1-140 chars, got ${joke.length}`);
  }
  if (joke.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  return joke;
}

function outputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  return outDir;
}

const joke = loadJoke();
const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote entry.txt (${joke.length} chars)`);
