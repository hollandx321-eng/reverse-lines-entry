// Reverse the lines of a file, byte for byte (Node 22).
//
// Brief: the input path is the first command-line argument; the result
// goes to standard output. Lines are separated by LF (U+000A) only; a
// carriage return inside a line is content and is preserved. Output is
// the lines in reverse order, each separated by a single newline, with
// a final newline after the last line. Empty input produces empty
// output.
//
// Working on raw bytes keeps every line's characters exactly as they
// were (CR, tabs, edge spaces, any Unicode) with no decoding step that
// could normalise anything. A trailing LF terminates the last line; it
// does not add an extra empty line, so the empty segment after a final
// LF is dropped before reversing. A last line without a trailing LF is
// still a line and gains the final newline in the output.
import { readFileSync } from "node:fs";

const data = readFileSync(process.argv[2]);
if (data.length > 0) {
  const lines = data.toString("latin1").split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  lines.reverse();
  process.stdout.write(Buffer.from(lines.join("\n") + "\n", "latin1"));
}
