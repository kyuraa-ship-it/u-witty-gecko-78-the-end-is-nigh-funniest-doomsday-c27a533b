// The End Is Nigh: Funniest Doomsday Prediction
// One line: the day the world ends + a short funny reason.
// The program runs a small candidate tournament scored on the published
// judge criteria (joke > day/reason fit > invention > tightness), picks
// the winner deterministically, and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Candidate = {
  text: string;
  joke: number; // criterion 2: lands the joke, surprise over obvious pun (0..5)
  fit: number; // criterion 3: day and reason read as one idea (0..4)
  invention: number; // criterion 4: fresh scenario / unlikely cause (0..3)
  tight: number; // criterion 5: one line, no wind-up (0..2)
};

const CANDIDATES: Candidate[] = [
  {
    text: "February 29, 2028: leap day unionizes, demands four centuries of back pay, and walks off the job — time stops with it.",
    joke: 5,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "February 2, 2027: the groundhog sees the apocalypse's shadow — six more weeks of winter, then nothing.",
    joke: 4,
    fit: 4,
    invention: 3,
    tight: 2,
  },
  {
    text: "December 31, 2026: humanity's free trial expires at midnight, and nobody saved the password to renew.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "December 21, 2026: the sun clocks out early for the solstice, and the night shift never shows up.",
    joke: 4,
    fit: 3,
    invention: 3,
    tight: 2,
  },
  {
    text: "October 13, 2028: Friday the 13th collects on two millennia of bad PR and ends the world out of spite.",
    joke: 4,
    fit: 4,
    invention: 2,
    tight: 2,
  },
  {
    text: "June 6, 2066: after forty years of waiting for the numbers to line up, the devil finally clocks in — and he is not rescheduling.",
    joke: 3,
    fit: 4,
    invention: 2,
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
const line = winner.text;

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
console.log(`winner (score ${score(winner)}): ${line}`);
