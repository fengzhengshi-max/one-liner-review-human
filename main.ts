import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Answers his own questions, ignores mine, then asks why I’m slow. Would not recommend as a boss. ★★☆☆☆";

// The gate only accepts 1-140 characters: fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
