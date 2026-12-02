// The Most Honest Warning Label for Humans — make.fun entry.
// Writes a single-line warning label for the box of a human being to
// /output/entry.txt. Deterministic, Node stdlib only, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents are mostly water, opinions, and unfinished plans. " +
  "Will insist 'I'm fine' while visibly falling apart.";

const MAX_WORDS = 25;
const MAX_CHARS = 180;

function validate(label: string): void {
  const words = label.trim().split(/\s+/);
  if (label.length < 1 || label.length > MAX_CHARS) {
    throw new Error(`label must be 1-${MAX_CHARS} chars, got ${label.length}`);
  }
  if (words.length > MAX_WORDS) {
    throw new Error(`label must be at most ${MAX_WORDS} words, got ${words.length}`);
  }
  if (label.trim() !== label || /\n/.test(label)) {
    throw new Error("label must be a single line with no surrounding whitespace");
  }
}

validate(LABEL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");

// Round-trip check: the file on disk must be exactly the label, one line.
import { readFileSync } from "node:fs";
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== LABEL + "\n") {
  throw new Error("round-trip check failed: entry.txt does not match the label");
}
console.log(`Wrote ${LABEL.length} chars, ${LABEL.split(/\s+/).length} words to /output/entry.txt`);
console.log(LABEL);
