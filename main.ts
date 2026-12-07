// The End Is Nigh: Funniest Doomsday Prediction — revision 2.
// One line: the day the world ends + a short funny reason, written to
// /output/entry.txt. The program runs a candidate tournament scored on
// the published judge criteria, in the judge's published order:
//   1. names an end-of-the-world date and a short funny reason (gate)
//   2. lands the joke: genuinely funny, surprises over the obvious pun
//   3. fits the day to the joke: day and reason read as one idea
//   4. shows invention: a fresh scenario, an unlikely cause, a twist
//   5. stays tight and readable in a single line
// The judge goes through the criteria in order and lets the first one
// where two lines differ decide, unless a later one differs by much
// more. The tournament below mirrors that: subscores use shrinking
// scales (joke 0..5, fit 0..4, invention 0..3, tightness 0..2) so the
// earlier criteria weigh more, and ties break by joke, then fit, then
// invention, then tightness, then the smaller text (the contest's own
// tie-break), so the pick is deterministic.
//
// Diagnosis (measured, blind rounds): the counting entry — the moon
// photobombs the sun and refuses to move (submission 01a2448c, rank
// 494/3596, score 492679) — REGRESSED against the earlier leap-day
// line it replaced (rank 258, score 572355). The moon revision changed
// axis to character-voice humor; the judge rewarded the leap-day
// line's institutional absurdism (a unionized calendar day) more.
// The moon line's fit is literal (August 2, 2027 is a real eclipse),
// but its premise is familiar and its invention is capped.
//
// Revision theory: return to the institutional axis that scored
// higher, and fix the leap-day line's weakness — its doom is asserted
// ("time stops with it") instead of caused. The candidate makes the
// doom a policy outcome: on December 26, the returns day after
// Christmas, somebody returns the universe without a receipt, and the
// store's answer — store credit only, no replacement world — is the
// end of the world, caused by the joke's own mechanism.
//
// Force_Last gate: the counting moon line and the leap-day line stay
// in the pool as bars. The winner may replace the counting entry only
// if it beats it on the official criteria: a higher weighted total
// AND a higher joke score (criterion 2 is the first deciding
// criterion once both lines pass criterion 1), and it must also clear
// the leap-day bar's total. Otherwise the program refuses to emit a
// revision and the counting entry stands.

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

// Criterion 1 is a gate every pool line passes: each names a specific
// future date in "Month D, YYYY:" form and a short funny reason in
// one line. The format is enforced by the self-check at the bottom.
//
// Honest rescoring by this builder (differs from the previous
// builder's 4/5 vs counting; recorded as assessed):
//   candidate vs counting, criterion by criterion:
//     1 date+reason : tie — both name a date and a reason; the
//                     eclipse date is a real event, December 26 is
//                     the cultural returns day; neither is vague.
//     2 joke        : candidate — "no replacement world" is a
//                     harder punchline than "refuses to move", and
//                     returning the universe surprises more than an
//                     eclipse photobomb, whose premise is familiar.
//                     The measured scores agree: the judge gave the
//                     institutional leap-day joke 572355 against
//                     the moon's 492679.
//     3 fit         : counting — a permanent eclipse is literal,
//                     physical causation on a real eclipse date;
//                     December 26 needs the returns-day inference
//                     and its doom is one step more abstract.
//     4 invention   : candidate — the universe as a returnable
//                     retail item, ended by store policy, is a
//                     fresher scenario than a vain moon.
//     5 tightness   : tie on score — both are one breath with no
//                     filler; the counting line is shorter (102 vs
//                     109 characters), so it is ahead on bytes.
//   Under the judge's order the first difference is criterion 2, so
//   the candidate wins the head-to-head, and criterion 4 reinforces
//   it by much more than the narrow criterion-3 deficit. Weighted
//   totals: candidate 13, counting 12 — a narrow, measured win.
//
//   candidate vs leap-day bar: joke candidate (5 vs 4), fit tie
//   (3 vs 3 — February 29 is intrinsic to leap day but its doom is
//   asserted; December 26 needs an inference but its doom is
//   caused), invention tie on score (3 vs 3 — leap day's four
//   centuries of back pay is qualitatively the fresher twist),
//   tightness candidate (2 vs 1; 109 vs 118 characters). Totals
//   13 vs 11: candidate wins, without claiming the invention point.

const CANDIDATES: Candidate[] = [
  {
    // December 26 is the day after Christmas, when gifts go back to
    // the store. Returning the universe without a receipt escalates
    // through store credit to the doom itself: no replacement world.
    // Every phrase jokes and the last one causes the end.
    text: "December 26, 2026: somebody returns the universe without a receipt — store credit only, no replacement world.",
    role: "candidate",
    joke: 5,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    // April 22 is Earth Day, so the fit is literal; a product recall
    // for a spinning defect is funny, but planet recalls are a more
    // travelled scenario than returning the universe, and the scope
    // (one planet, owners told to stop) lands softer than no
    // replacement world. Closest alternative; loses on joke.
    text: "April 22, 2027: Earth is recalled for a spinning defect — owners are told to stop using the planet immediately.",
    role: "alternative",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    // February 1 reads as a billing date only by inference, so the
    // fit is weak; autopay failure suspending gravity is relatable
    // and the floating doom is caused, but subscription-service
    // cosmos jokes are well travelled. Loses on fit and invention.
    text: "February 1, 2027: gravity's autopay fails, service is suspended, and everything floats away.",
    role: "alternative",
    joke: 4,
    fit: 2,
    invention: 2,
    tight: 2,
  },
  {
    // November 11 at 11:11 is a perfect date-time fit and granting
    // every wish at once is inventive, but why granted wishes end
    // the world is left vague, so the joke lands softer than the
    // candidate's explicit no-replacement doom. Ties the candidate
    // on weighted total (13) and loses the joke-first tie-break.
    text: "November 11, 2027: everyone wishes at 11:11 at once, the universe grants them all, and it can't take any back.",
    role: "alternative",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    // Counting entry (submission 01a2448c, rank 494/3596, score
    // 492679), kept as the Force_Last bar. August 2, 2027 is a real
    // total solar eclipse: the photobomb is literal and refusing to
    // move makes the eclipse permanent, so fit is maximal. Rescored
    // honestly below the candidate on joke and invention: the
    // eclipse premise is familiar, and the measured score already
    // placed this axis below the institutional leap-day line.
    text: "August 2, 2027: the moon photobombs the sun, decides it's the main character now, and refuses to move.",
    role: "counting",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    // Earlier bar (rank 258, score 572355), kept so the revision
    // must clear the stronger measured line too, not only the
    // counting one. Leap day unionizing for four centuries of back
    // pay is the most inventive premise in the pool, but the doom
    // is asserted rather than caused and the three-clause chain
    // runs longest (118 characters), so tightness is lowest.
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

// Judge-order comparison: weighted total first, then the criteria in
// their published order (joke, fit, invention, tightness), then the
// smaller text, then lexicographic order for full determinism.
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

// Force_Last revision gate: the winner replaces the counting entry
// only when it beats that entry on the official criteria — higher
// weighted total and higher joke score — and also clears the
// leap-day bar's total. A bar winning its own tournament, or a tie
// with the counting entry, means no revision is emitted.
if (
  winner.role === "counting" ||
  winner.role === "bar" ||
  score(winner) <= score(counting) ||
  winner.joke <= counting.joke ||
  score(winner) <= score(bar)
) {
  throw new Error(
    `revision does not beat the counting entry (winner ${score(winner)} vs counting ${score(counting)}, bar ${score(bar)})`,
  );
}

// Gate self-check. The sealed scorer requires /output/entry.txt to
// be UTF-8 text of 1 to 200 characters, not only white space. The
// brief adds the shape every prediction must take: one line,
// "Month D, YYYY: <short funny reason>.", naming a real future date.
// Both are enforced here, for the winning line and for every pool
// line, so a malformed candidate can never win by accident. The
// future check compares against the competition's entries-close
// date (2026-12-07) as a fixed constant — never the wall clock —
// so two runs always agree byte for byte.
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
