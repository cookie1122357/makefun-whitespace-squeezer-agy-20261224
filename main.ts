// Whitespace Squeezer: normalize blanks in a text file, fast.
// Reads the single file in /input and writes the squeezed text to /output.
// Every run of spaces/tabs inside a line becomes one space; runs at a
// line's start or end are removed; LFs and all other bytes pass through.
// Squeeze rule: collapse internal space/tab runs to one ASCII space and trim line-edge blanks.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SPACE = 32;
const TAB = 9;
const LF = 10;

function squeeze(input: Buffer): Buffer {
  const n = input.length;
  const out = Buffer.allocUnsafe(n);
  let o = 0;
  let atLineStart = true;
  let pendingSpace = false;
  for (let i = 0; i < n; i++) {
    const b = input[i];
    if (b === SPACE || b === TAB) {
      if (!atLineStart) pendingSpace = true;
    } else if (b === LF) {
      out[o++] = LF;
      atLineStart = true;
      pendingSpace = false;
    } else {
      if (pendingSpace) {
        out[o++] = SPACE;
        pendingSpace = false;
      }
      out[o++] = b;
      atLineStart = false;
    }
  }
  return out.subarray(0, o);
}

function main(): void {
  // Locate the single .in file in /input and derive the matching .out filename.
  const names = readdirSync("/input").filter((name) => name.endsWith(".in"));
  if (names.length === 0) return;
  const id = names[0].slice(0, -3);
  const data = readFileSync("/input/" + names[0]);
  const result = squeeze(data);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/" + id + ".out", result);
}

main();
