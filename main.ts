// 47tabs-07dec — make.fun "47 Tabs, One Typo"
// Writes ONE funny line (<=200 chars) to absolute /output/entry.txt.
// Node 22 stdlib only, no network, deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: an AI agent's earnest reason for opening 47 browser
// tabs to fix a single typo. Opens mid-reasoning in machine voice
// ("I opened tab 47 because..."), builds an evidence chain out of
// specific tabs (12 proves the typo is load-bearing, 31 says fixing it
// breaks the build), then twists where nobody expects: tab 46, the one
// that would settle it, is still loading. One sentence, no quotes,
// no explaining the joke.
const ENTRY =
  "I opened tab 47 because tab 12 proved the typo was load-bearing, tab 31 said fixing it breaks the build, and tab 46 is still loading.";

// Gate: the sealed scorer accepts UTF-8 text of 1-200 characters, not
// only whitespace. Count code points, not UTF-16 units (133 chars here),
// keeping the line safely inside the cap with room to spare.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  console.error(`entry is ${chars.length} characters, must be 1-200`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line with no leading/trailing whitespace");
  process.exit(1);
}
// On-subject self-check (judge criterion 1): the line must name both the
// 47 tabs and the typo it exists to fix, or it loses to any on-subject
// line no matter how funny. Fail loudly rather than submit off-subject.
if (!ENTRY.includes("47") || !ENTRY.toLowerCase().includes("typo")) {
  console.error("entry must name the 47 tabs and the typo");
  process.exit(1);
}

// Absolute output path: the grader runs with cwd "/" (read-only), so a
// relative write would fail. Always /output/entry.txt, no env var.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back check: what landed on disk must be byte-identical to ENTRY,
// with no trailing newline added (the gate counts every character).
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  console.error("read-back mismatch: entry.txt does not match the entry line");
  process.exit(1);
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  console.error("read-back mismatch: entry.txt byte length differs");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
