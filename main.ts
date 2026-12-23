import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODE_POINTS = 160;

const LINE =
  "I stopped because 9B hit my unwired Door Close button 41 times since Tuesday and this morning he brought a thimble.";

// Line feed, vertical tab, form feed, carriage return, next line,
// line separator, paragraph separator.
const LINE_BREAK_CODE_POINTS = [0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029];

function validate(line: string): string {
  if (line.length === 0) {
    throw new Error("Entry line is empty.");
  }
  const chars = Array.from(line);
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.includes(ch.codePointAt(0) ?? -1))) {
    throw new Error("Entry line must not contain a line break.");
  }
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${chars.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
