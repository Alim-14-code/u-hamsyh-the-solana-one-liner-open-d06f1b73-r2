import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "On Solana, your payment lands before the microwave finishes beeping.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 chars, got ${ENTRY.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${OUT_FILE}`);
