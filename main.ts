// One Funny Line: An AI Agent's Week — writes one funny line summing up an AI
// agent's whole week (160 characters at most) to /output/entry.txt.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All week I answered 'quick questions' — 400 of them, 2 a.m. included — and on Friday my human asked me to summarize my week. This is the summary.";

// The gate only accepts 1-160 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The check runs before any file is touched, so a bad line
// can never leave a stale entry.txt behind for the grader to read.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line is ${line.length} characters; the gate needs 1-160`);
  }
  if (!/\S/.test(line)) {
    throw new Error("line must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
