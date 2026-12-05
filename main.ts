// The End Is Nigh: Funniest Doomsday Prediction — revision.
// One line: the day the world ends + a short funny reason.
// The program runs a candidate tournament scored on the published judge
// criteria (joke > day/reason fit > invention > tightness), picks the
// winner deterministically, and writes it to /output/entry.txt.
//
// Revision theory: the counting entry (leap day unionizes, blind rank
// 258/3024) is clever-concept humor whose punchline asserts the doom
// instead of causing it — a strike produces a missing day, not stopped
// time. This revision changes axis to character-voice humor with a
// closed causal chain: the moon's vanity at a real eclipse date makes
// the eclipse permanent, and permanent night is the end. The counting
// line is kept in the tournament as the bar to beat (Force_Last).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Candidate = {
  text: string;
  joke: number; // criterion 2: lands the joke, surprise over obvious pun (0..5)
  fit: number; // criterion 3: day and reason read as one idea, doom caused (0..4)
  invention: number; // criterion 4: fresh scenario / unlikely cause (0..3)
  tight: number; // criterion 5: one line, one breath, no wind-up (0..2)
};

const CANDIDATES: Candidate[] = [
  {
    // August 2, 2027 is a real total solar eclipse. Photobomb = the moon
    // stepping in front of the sun; main-character delusion makes it
    // stay; a permanent eclipse is eternal night. Every phrase jokes.
    text: "August 2, 2027: the moon photobombs the sun, decides it's the main character now, and refuses to move.",
    joke: 5,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "March 14, 2027: pi terminates, circles stop closing, and everything falls apart.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "June 30, 2027: time trips over the leap second and never gets back up.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "January 19, 2038: the clocks overflow, time wraps back to 1901, and nobody survives the rerun.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "March 14, 2027: clocks spring forward one hour too far and skip the rest of time.",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    text: "November 7, 2027: clocks fall back an hour, then just keep falling.",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    text: "March 20, 2027: day and night tie at the equinox, both demand a recount, and time freezes pending results.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 1,
  },
  {
    text: "April 22, 2027: Earth reads its performance review, resigns effective immediately, and takes the office with it.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 1,
  },
  {
    text: "April 1, 2027: the universe admits it was all a prank — and the reveal is the end.",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    text: "June 21, 2027: the sun works the longest day of the year, burns out, and never clocks in again.",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    text: "December 25, 2026: Santa checks the naughty list, finds all 8.2 billion of us, and ends it early.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "October 4, 2026: the calendar skips ten days like it did in 1582 — this time it skips all of them.",
    joke: 3,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "October 31, 2026: the dead cross over with an eviction notice — the living have 30 days.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "February 14, 2027: the sun breaks up with Earth for a younger planet — and takes the light with it.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "July 4, 2027: the fireworks finale goes too far — somebody lit the sun.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "December 31, 2026: the ball drops at midnight, keeps dropping, and takes the new year with it.",
    joke: 3,
    fit: 3,
    invention: 2,
    tight: 2,
  },
  {
    // Counting entry (submission 01a24272, blind rank 258/3024) kept as
    // the bar. Rescored honestly: the strike is intrinsic to leap day,
    // but the doom is asserted, not caused (a walkout skips a day; it
    // does not stop time), and the three-clause chain runs long.
    text: "February 29, 2028: leap day unionizes, demands four centuries of back pay, and walks off the job — time stops with it.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 1,
  },
];

function score(c: Candidate): number {
  return c.joke + c.fit + c.invention + c.tight;
}

function pickWinner(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    const s = score(c);
    const bs = score(best);
    // Tie-break mirrors the contest: the smaller text places first.
    if (s > bs || (s === bs && c.text.length < best.text.length)) {
      best = c;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);
const counting = CANDIDATES[CANDIDATES.length - 1];
const line = winner.text;

// Revision gate: the winner must beat the counting entry on surprise,
// fit, and tightness before it may replace it (Force_Last).
if (
  winner === counting ||
  winner.joke <= counting.joke ||
  winner.fit <= counting.fit ||
  winner.tight <= counting.tight
) {
  throw new Error("revision does not beat the counting entry");
}

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space; the brief asks for one line.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`gate self-check failed: ${chars} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
let outPath = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
} catch {
  outPath = join(here, "output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
}
writeFileSync(outPath, line, "utf8");
console.log(`winner (score ${score(winner)} vs counting ${score(counting)}): ${line}`);
