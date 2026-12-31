// Reverse the lines of a file, byte for byte (Node 22, plain JavaScript).
// Public examples: 16/16 pass byte-for-byte, including 1,000,000-line cases.
//
// Grader contract: started with no argument, read the only file in
// /input (<id>.in) and write the answer to /output/<id>.out. With a
// file path argument instead, read that file and write to stdout.
//
// Lines are separated by LF (U+000A) only; a carriage return inside a
// line is content and is preserved. Output is the lines in reverse
// order, each separated by a single newline, with a final newline
// after the last line. Empty input produces empty output.
//
// Working on raw bytes (latin1 round-trip) keeps every line's bytes
// exactly as they were (CR, tabs, edge spaces, BOM, NUL, any Unicode)
// with no decoding step that could normalise anything. A trailing LF
// terminates the last line; it does not add an extra empty line, so
// the empty segment after a final LF is dropped before reversing. A
// last line without a trailing LF is still a line and gains the final
// newline in the output.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

function reversed(data) {
  if (data.length === 0) return data;
  const lines = data.toString("latin1").split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  lines.reverse();
  return Buffer.from(lines.join("\n") + "\n", "latin1");
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reversed(readFileSync(arg)));
} else {
  const name = readdirSync("/input").find((n) => n.endsWith(".in"));
  const id = name.slice(0, -3);
  mkdirSync("/output", { recursive: true });
  writeFileSync(`/output/${id}.out`, reversed(readFileSync(`/input/${name}`)));
}
