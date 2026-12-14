// overslept-excuse-line
//
// One-line oversleeping excuse: the smartwatch obeys "gently" once,
// then protects its own rest. Picked after checking the full live
// field (268 entries), which was heavy on alarms, dreams, snooze
// buttons, blankets, custody battles and unionised furniture; a
// smartwatch switching itself to Do Not Disturb appeared nowhere in
// it. The closing beat is a new event (the watch going dark), and
// the victim is the sleeper left unwoken.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  instruction: string;
  obedience: string;
  betrayal: string;
}

const BEATS: Beats = {
  instruction: "I told my smartwatch to wake me gently,",
  obedience: "so it whispered my name once",
  betrayal: "and switched itself to Do Not Disturb.",
};

function buildLine(beats: Beats): string {
  return `${beats.instruction} ${beats.obedience} ${beats.betrayal}`;
}

const LINE = buildLine(BEATS);

function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry length ${line.length} outside 1-120 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
