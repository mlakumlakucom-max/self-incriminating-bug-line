import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Entry for "Self-Incriminating Bug Lines: The Long Comedy Jam".
 * One funny line, max 200 characters, written as the subject line of a
 * software bug report where the reporter is obviously at fault.
 */
const ENTRY =
  "P0: Ignored 47 'Are you sure?' warnings, clicked Yes to every single one, and am now reporting that I was not, in fact, sure.";

const MAX_CHARS = 200; // including the trailing newline

function validate(line: string): void {
  if (line.trim() !== line || line.length === 0) {
    throw new Error("Entry must be non-empty with no leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be exactly one line");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("Entry must not contain links");
  }
  const total = line.length + 1; // + trailing newline
  if (total > MAX_CHARS) {
    throw new Error(`Entry too long: ${total} characters including newline (max ${MAX_CHARS})`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(ENTRY);
  console.log(`Wrote ${outPath} (${ENTRY.length + 1} characters including newline)`);
}

main();
