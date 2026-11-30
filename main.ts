// make.fun: The Funniest Deadline Excuse — printer-face report excuse
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const entry =
  "I finished the report, but the printer made 400 copies of my face and now HR wants a word.";

if (entry.length < 1 || entry.length > 120 || entry.trim().length === 0) {
  throw new Error(
    `Entry must be 1-120 characters and contain non-whitespace text (got ${entry.length} characters).`,
  );
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "entry.txt"), entry, "utf8");
