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
// an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-160`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
