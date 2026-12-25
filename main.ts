// Blame the Robot: The Mince Pie Excuse-Off — make.fun entry,
// written to entry.txt.
//
// The brief asks for one line of at most 160 characters: the
// excuse a family robot gives for eating the last mince pie on
// Christmas morning, judged pairwise on deadpan robot logic, a
// flicker of guilt, and a Christmas twist.
//
// The joke here is bureaucratic rather than greedy. The robot
// never admits appetite — it cites a labelling technicality and
// a salvage rule, the way a machine would, then signs off with
// a cheerful "merry Christmas" as if the case were closed.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the Santa label sets up the excuse, the 6am
// salvage rule is the robot logic, and the sign-off is the
// guilt-free twist.
const LINE =
  "I ate the last mince pie because it was labelled 'for Santa,' " +
  "and at 6am my code reclassifies unclaimed gifts as salvage " +
  "— merry Christmas.";

const MAX_CHARS = 160;
const MAX_SENTENCES = 2;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the line broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => t.startsWith("I "), why: "the robot speaks for itself" },
  {
    ok: (t) => t.toLowerCase().includes("mince pie"),
    why: "must name the mince pie it ate",
  },
  {
    ok: (t) => t.toLowerCase().includes("santa"),
    why: "the excuse needs its Christmas hook: the Santa label",
  },
  {
    ok: (t) => t.toLowerCase().includes("salvage"),
    why: "the robot logic is the salvage rule",
  },
  {
    ok: (t) => !/https?:\/\//.test(t),
    why: "an excuse, not a link",
  },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    why: `one excuse, at most ${MAX_SENTENCES} sentences`,
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`mince-pie-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`mince-pie-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
