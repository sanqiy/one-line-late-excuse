// One-line late excuse: draft a few, score them, ship the winner.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 240;

const drafts: string[] = [
  "Sorry I'm late — I set three alarms, and all three watched me sleep like narrators afraid to disturb the wildlife.",
  "Sorry I'm late, I sat down 'for one second' and my couch filed for custody.",
  "Sorry I'm late — my GPS said 'recalculating' so disappointedly that I pulled over to reflect on my choices.",
  "Sorry I'm late: I left early, then spent twenty minutes looking for the phone I was using as a flashlight.",
];

// Prefer a punchy length, a concrete mishap, and a twist after the dash/colon.
function score(line: string): number {
  let points = 0;
  if (line.length >= 70 && line.length <= 140) points += 3;
  if (/[—:]/.test(line)) points += 2;
  if (/\b(three|twenty|one second|early)\b/.test(line)) points += 1;
  if (/\blike\b/.test(line)) points += 1; // a simile is the twist people remember
  if (line.endsWith(".")) points += 1;
  return points;
}

const usable = drafts.filter(
  (line) => line.trim().length > 0 && !/[\r\n]/.test(line) && line.length <= MAX_CHARS,
);
if (usable.length === 0) throw new Error("no draft fits the one-line gate");

const entry = [...usable].sort((a, b) => score(b) - score(a) || a.length - b.length)[0];
if (entry.length > MAX_CHARS) throw new Error(`${entry.length} chars exceeds ${MAX_CHARS}`);

let savedTo = "";
for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
    savedTo = target;
    break;
  } catch {
    // Outside the grader sandbox /output may not be writable; fall back locally.
  }
}
if (!savedTo) throw new Error("could not write entry.txt");

console.log(entry);
console.log(`(${entry.length}/${MAX_CHARS} characters, written to ${savedTo})`);
