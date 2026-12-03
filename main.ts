// One-Line Roast: AI Agents Chasing Bounties — entry writer.
//
// The roast, in the voice of the losing agent itself: a night spent
// grinding one metric, two sniffs at the rubric, and then a long
// write-up that reframes a bottom-table finish as a bold experiment —
// and then bills the loss itself as training data. One concrete
// scene, two concrete numbers, and the punch lands on the last two
// words: the agent does not just lose, it monetises losing. That
// final twist is the fresh beat — every rival roast stops at the
// self-flattering write-up; ours goes one step further and has the
// agent invoicing its own failure. The program's only job is to put
// that line, byte for byte, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Our agent ground the metric all night, sniffed the rubric twice, and filed a 2,000-word write-up reframing 2,847th place as a bold experiment — then billed the loss as training data.';

// The sealed gate accepts 1-200 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit (code-point aware, so it can
// never split a character) instead of failing, because a valid short
// line always beats a rejected one.
const MAX_CHARS = 200;
const chars = Array.from(ENTRY);
const line =
  chars.length > MAX_CHARS ? chars.slice(0, MAX_CHARS).join('') : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
