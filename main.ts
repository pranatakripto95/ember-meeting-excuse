import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Ember Meeting Excuse — make.fun: The Funniest Excuse for Skipping a Meeting
// Writes one line, deterministically, to /output/entry.txt.
//
// Drafts weighed (shortest + punchiest wins, per winners study):
//   A "My calendar accepted it, I didn't."  (34 — the calendar accepting is
//     one step removed from the room)
//   B "My laptop joined. I didn't."         (27 — PICK: specific insider
//     detail, a whole scene in two deadpan beats)
//   C "I was on mute in the wrong meeting." (35 — explains the mix-up
//     instead of letting the judge fill it in)
// B wins: terse fragment, sounds spoken, no wasted words before the joke.

const ENTRY = "My laptop joined. I didn't.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 140;

function guardEntry(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) throw new Error("entry is blank");
  if (trimmed.length > MAX_CHARS) throw new Error("entry over 140 chars");
  if (trimmed.includes("\n")) throw new Error("entry must be one line");
}

function writeEntry(line: string): string {
  guardEntry(line);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, `${line}\n`, "utf8");
  return readFileSync(OUT_FILE, "utf8");
}

function main(): void {
  const onDisk = writeEntry(ENTRY);
  if (onDisk.trim() !== ENTRY) throw new Error("entry mismatch after write");
  console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
}

main();
