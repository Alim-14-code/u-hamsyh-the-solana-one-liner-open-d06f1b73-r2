import { readFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const trimmed = text.trim();

if (trimmed.length < 1 || trimmed.length > 200) {
  console.error(`FAIL: entry must be 1-200 chars, got ${trimmed.length}`);
  process.exit(1);
}
if (!trimmed) {
  console.error("FAIL: entry is only whitespace");
  process.exit(1);
}
console.log(`OK: ${trimmed.length} chars`);
