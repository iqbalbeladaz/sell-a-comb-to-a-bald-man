// sell-a-comb-to-a-bald-man: writes one line that sells a raincoat to a
// fish to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, fully deterministic.
//
// The line: a dead-straight pitch for the wettest customer alive. It names
// the thing and the price, gives real-sounding product features
// (seam-sealed, dries in seconds) and a guarantee, then lands the laugh in
// the last few words: even the ocean has wet days. The humour comes from
// the mismatch itself — a raincoat for a creature that lives in water —
// never from a bolted-on punchline. Fresh pair (not the comb retold),
// 129 of the 199 characters allowed, nothing wasted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

const TEXT =
  "Raincoat for a fish, $14.99 \u2014 seam-sealed, dries in seconds, " +
  "guaranteed to keep you dry in the rain. Even the ocean has wet days.";

// The gate requires 1-199 Unicode code points, not only whitespace, and
// the brief asks for one line: fail loudly here rather than shipping an
// entry the scorer refuses.
const length = [...TEXT].length;
if (length < 1 || length > 199 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} characters, outside 1-199`);
}
if (/\r|\n/.test(TEXT)) {
  throw new Error("entry text must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read back what was written and refuse a partial or altered write: the
// gate scores exactly these bytes, so a silent mismatch must fail here.
if (readFileSync(OUT, "utf8") !== TEXT) {
  throw new Error("entry.txt read-back does not match the entry text");
}

// The gate counts characters, but the leaderboard's Size column counts
// bytes: confirm the file's byte length is exactly the UTF-8 encoding of
// the text, so no stray byte (BOM, trailing newline) slips in.
if (readFileSync(OUT).length !== Buffer.byteLength(TEXT, "utf8")) {
  throw new Error("entry.txt byte length does not match the entry text");
}
