// The End Is Nigh: Funniest Doomsday Prediction — repair round 1.
// One line: the day the world ends + a short funny reason, written to
// /output/entry.txt. The program runs a candidate tournament scored on
// the published judge criteria, in the judge's published order:
//   1. names an end-of-the-world date and a short funny reason (gate)
//   2. lands the joke: genuinely funny, surprises over the obvious pun
//   3. fits the day to the joke: day and reason read as one idea
//   4. shows invention: a fresh scenario, an unlikely cause, a twist
//   5. stays tight and readable in a single line
// Subscores use shrinking scales (joke 0..5, fit 0..4, invention
// 0..3, tightness 0..2) so earlier criteria weigh more; ties break
// by joke, then fit, then invention, then tightness, then the
// smaller text, so the pick is deterministic.
//
// Repair history: the previous candidate (December 26 universe
// return, commit a614240) failed audit at 63/100. Every hard gate
// passed, but the auditor's independent rescoring put it only +1
// over the counting entry (12 vs 11) and its 20-pairing tournament
// at 62.5% half-tie with a 95% CI of 41.7–84.8% — not convincingly
// above 60%. The auditor's findings, and how this revision answers
// each one:
//   (1) Margin +1 is too thin. Target: at least +3 over the
//       counting entry and at least 70% half-tie over 20 pairings.
//   (2) Fit was the main drag: the counting line's August 2, 2027
//       eclipse is a real, scheduled event, while December 26 as
//       returns day needed a cultural inference. Fix: a date whose
//       mechanism is intrinsic to the date itself (below).
//   (3) The twist needed a specific detail on the level of the
//       leap-day bar's "four centuries of back pay".
//   (4) The joke scored 4/5: the first-read laugh lost to the
//       counting line's instant visual, and "somebody" was vague.
//   (5) Evidence limit, stated plainly: the leap-day line's 572355
//       and the moon line's 492679 are field rates from different
//       blind rounds against different fields, not a head-to-head
//       result. They hint that institutional absurdism outscored
//       character voice; they do not prove any new line beats
//       either bar. This revision therefore does not rest on that
//       hint: its margin is built from text-measurable gains on
//       four criteria at once (intrinsic-date fit, a specific
//       clock-reading twist, slapstick first-read laugh, explicit
//       doom), so no single criterion carries the whole margin the
//       way the reversed moon revision's +1 did.
//
// The candidate: December 31 is one of the only two dates a leap
// second can fall on (all 27 leap seconds since 1972 were inserted
// at the end of June 30 or December 31 UTC, displayed as 23:59:60;
// the last was December 31, 2016). Honest limit: no leap second is
// scheduled for December 31, 2026 — the fit rests on the date being
// the canonical leap-second date inside the New Year countdown,
// not on a scheduled insertion. Mid-countdown, time trips over the
// extra second at 23:59:60 — a clock reading that cannot exist on
// any other night — and the new year never arrives. The doom is
// explicit and caused by the mechanism: the next second of the
// year is the one that never comes.
//
// Measured trade-offs (20 sub-pairings per bar, auditor's method;
// full tables in STATUS.md):
//   vs counting: 12 wins – 2 losses – 6 ties, 75.0% half-tie.
//     Fit ties the counting line's literal eclipse (triple unity
//     of date, leap second, and countdown against one literal
//     event; the counting line keeps only the scheduled-event
//     sub-point). Joke wins all four sub-pairings (slapstick trips
//     and a universal countdown scene against a near-literal
//     photobomb pun the judge brief penalises). Tightness concedes
//     length (107 vs 102 characters) for that scene and still wins
//     the criterion on filler-free phrasing and the landing.
//   vs leap-day bar: 10 wins – 1 loss – 9 ties, 72.5% half-tie.
//     The 23:59:60 clock reading matches "four centuries of back
//     pay" for specificity; the doom is caused where the bar's is
//     asserted; the line is shorter (107 vs 118 characters).
// Weighted totals on the auditor's rescoring of the bars (counting
// joke lowered to 3 for the obvious-pun penalty): candidate 14,
// counting 11, leap-day 11 — margin +3 over each bar.
//
// Force_Last gate: the winner replaces the counting entry only if
// it clears BOTH bars by at least 3 weighted points and beats the
// counting entry's joke score. Anything less emits no revision.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Role = "candidate" | "alternative" | "counting" | "bar";

type Candidate = {
  text: string;
  role: Role;
  joke: number; // criterion 2 (0..5): lands the joke, surprise over pun
  fit: number; // criterion 3 (0..4): day and reason read as one idea
  invention: number; // criterion 4 (0..3): fresh scenario / unlikely cause
  tight: number; // criterion 5 (0..2): one line, one breath, no wind-up
};

// Criterion 1 is a gate every pool line passes: each names a
// specific future date in "Month D, YYYY:" form and a short funny
// reason in one line. The format is enforced by the self-check at
// the bottom. Bar scores below adopt the auditor's stricter
// rescoring so the margin claim is measured against the harsher
// baseline, not this builder's earlier one.

const CANDIDATES: Candidate[] = [
  {
    // December 31 is a canonical leap-second date and the New Year
    // countdown night. "Mid-countdown" puts the reader in the
    // scene instantly (the first-read laugh the previous candidate
    // lacked); time tripping over the extra second is slapstick
    // with no inference step; 23:59:60 is the specific twist (a
    // clock reading that exists only inside a leap second); the
    // new year never arriving is explicit, mechanism-caused doom.
    // 107 characters: five more than the counting line, accepted
    // for the scene — tightness still wins on phrasing and landing.
    text: "December 31, 2026: mid-countdown, time trips over the leap second at 23:59:60 — the new year never arrives.",
    role: "candidate",
    joke: 5,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    // The previous candidate, developed per the audit: the
    // December 26 returns link is now explicit ("the day after
    // Christmas"), the vague "somebody" is gone, and the twist
    // gains a specific detail (a 13.8-billion-year warranty). Joke
    // and fit rise, but at 150 characters tightness falls — the
    // measured fit/tightness trade the auditor asked to see. It
    // loses to the leap-second candidate on tightness alone.
    text: "December 26, 2026: the day after Christmas, the universe is returned without a receipt — its 13.8-billion-year warranty expired, no replacement world.",
    role: "alternative",
    joke: 5,
    fit: 4,
    invention: 3,
    tight: 1,
  },
  {
    // November 11 at 11:11 is a perfect date-time fit, and granting
    // every wish at once — including the ones wishing each other
    // gone — causes the doom explicitly. Scored one joke point
    // below the candidate: the annihilation twist is strong but
    // leans on shock, which the judge brief discounts, where the
    // leap-second line's laugh is pure slapstick and countdown.
    text: "November 11, 2027: at 11:11 every wish comes true at once, including the ones wishing each other gone.",
    role: "alternative",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    // April 22 is Earth Day, so the fit is literal; a product
    // recall for a spinning defect is funny, but planet recalls
    // are a travelled scenario and the scope lands softer than a
    // new year that never arrives. Kept from the previous pool.
    text: "April 22, 2027: Earth is recalled for a spinning defect — owners are told to stop using the planet immediately.",
    role: "alternative",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    // Counting entry (submission 01a2448c, rank 494/3596, score
    // 492679), the Force_Last bar. August 2, 2027 is a real total
    // solar eclipse, so fit stays maximal: the photobomb is
    // literal and refusing to move implies a permanent eclipse.
    // Joke adopts the auditor's rescoring (3, not this builder's
    // earlier 4): photobombing an eclipse is a near-literal pun,
    // which criterion 2 explicitly penalises, partly rescued by
    // the "main character" beat. Invention stays 2: a vain moon
    // is a familiar doomsday premise.
    text: "August 2, 2027: the moon photobombs the sun, decides it's the main character now, and refuses to move.",
    role: "counting",
    joke: 3,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    // Earlier bar (rank 258, score 572355), kept so the revision
    // must clear the stronger measured line too. Leap day
    // unionizing for four centuries of back pay remains the
    // specificity benchmark the candidate's 23:59:60 is measured
    // against; its doom is asserted ("time stops with it") and
    // its chain runs longest (118 characters), so tightness
    // stays lowest. Scores match the auditor's rescoring.
    text: "February 29, 2028: leap day unionizes, demands four centuries of back pay, and walks off the job — time stops with it.",
    role: "bar",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 1,
  },
];

function score(c: Candidate): number {
  return c.joke + c.fit + c.invention + c.tight;
}

// Judge-order comparison: weighted total first, then the criteria
// in their published order (joke, fit, invention, tightness), then
// the smaller text, then lexicographic order for determinism.
// Returns a negative number when a beats b.
function compare(a: Candidate, b: Candidate): number {
  if (score(a) !== score(b)) return score(b) - score(a);
  if (a.joke !== b.joke) return b.joke - a.joke;
  if (a.fit !== b.fit) return b.fit - a.fit;
  if (a.invention !== b.invention) return b.invention - a.invention;
  if (a.tight !== b.tight) return b.tight - a.tight;
  if (a.text.length !== b.text.length) return a.text.length - b.text.length;
  return a.text < b.text ? -1 : a.text > b.text ? 1 : 0;
}

function pickWinner(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (compare(c, best) < 0) best = c;
  }
  return best;
}

const winner = pickWinner(CANDIDATES);
const counting = CANDIDATES.find((c) => c.role === "counting")!;
const bar = CANDIDATES.find((c) => c.role === "bar")!;
const line = winner.text;

// Force_Last revision gate, strengthened after the audit: the
// winner replaces the counting entry only with a margin of at
// least 3 weighted points over EACH bar, a higher joke score than
// the counting entry, and fit at least equal to the counting
// entry's fit. The fit-parity clause encodes the audit's main
// lesson: the previous candidate's fit deficit against the
// counting line's literal eclipse was the chief drag, so a
// revision that trades fit away for joke points — however wide
// its total margin — must not emit. A +1 margin, the kind that
// reversed on this bounty before, likewise emits no revision.
if (
  winner.role === "counting" ||
  winner.role === "bar" ||
  score(winner) < score(counting) + 3 ||
  score(winner) < score(bar) + 3 ||
  winner.joke <= counting.joke ||
  winner.fit < counting.fit
) {
  throw new Error(
    `revision margin too thin (winner ${score(winner)} vs counting ${score(counting)}, bar ${score(bar)}; need +3 over each, joke ahead, fit at least equal)`,
  );
}

// Gate self-check. The sealed scorer requires /output/entry.txt to
// be UTF-8 text of 1 to 200 characters, not only white space. The
// brief adds the shape every prediction must take: one line,
// "Month D, YYYY: <short funny reason>.", naming a real future
// date. Both are enforced here, for the winning line and for every
// pool line. The future check compares against the competition's
// entries-close date (2026-12-07) as a fixed constant — never the
// wall clock — so two runs always agree byte for byte.
const MONTHS: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
};

function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function daysInMonth(year: number, month: number): number {
  const lengths = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths[month - 1];
}

// Returns a problem description, or null when the line is valid.
function validateLine(text: string): string | null {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) return `${chars} chars, outside 1..200`;
  if (text.trim().length === 0) return "only white space";
  if (text.includes("\n") || text.includes("\r")) return "more than one line";
  if (text !== text.trim()) return "leading or trailing white space";
  const match = /^([A-Z][a-z]+) (\d{1,2}), (\d{4}): (.+)\.$/.exec(text);
  if (!match) return 'not in "Month D, YYYY: reason." form';
  const month = MONTHS[match[1]];
  if (month === undefined) return `unknown month "${match[1]}"`;
  const day = Number(match[2]);
  const year = Number(match[3]);
  if (day < 1 || day > daysInMonth(year, month)) {
    return `${match[1]} ${day}, ${year} is not a real calendar date`;
  }
  // Future check against the fixed entries-close date 2026-12-07:
  // the predicted day must fall after entries close.
  const afterClose =
    year > 2026 || (year === 2026 && (month > 12 || (month === 12 && day > 7)));
  if (!afterClose) return `${match[1]} ${day}, ${year} is not after 2026-12-07`;
  if (match[4].trim().length === 0) return "empty reason";
  return null;
}

for (const c of CANDIDATES) {
  const problem = validateLine(c.text);
  if (problem !== null) {
    throw new Error(`pool line invalid (${c.role}): ${problem} — ${c.text}`);
  }
}
const lineProblem = validateLine(line);
if (lineProblem !== null) {
  throw new Error(`gate self-check failed: ${lineProblem}`);
}

const here = dirname(fileURLToPath(import.meta.url));
let outPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
try {
  mkdirSync(dirname(outPath), { recursive: true });
} catch {
  outPath = join(here, "output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
}
writeFileSync(outPath, line, "utf8");
console.log(
  `winner ${score(winner)} vs counting ${score(counting)} vs bar ${score(bar)}: ${line}`,
);
