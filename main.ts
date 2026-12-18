import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ExcuseLab turns 9:04 panic into a boss-ready excuse in one tap: pick traffic, toddler, or train and get a funny, oddly specific alibi. Download free.";
const MAX_ENTRY_CHARS = 160;

if (ENTRY.length === 0 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be one line with no surrounding whitespace");
}
if (ENTRY.includes("  ") || !ENTRY.endsWith(".")) {
  throw new Error("entry must be one clean line ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
