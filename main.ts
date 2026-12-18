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

const words = ENTRY.split(" ");
if (words.length < 10) {
  throw new Error("entry must read as a full listing description");
}
const listingCues = ["turns", "pick", "Download"];
for (const cue of listingCues) {
  if (!ENTRY.includes(cue)) {
    throw new Error(`entry is missing its listing cue: ${cue}`);
  }
}
if (/https?:\/\//.test(ENTRY)) {
  throw new Error("entry must not contain a URL");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
