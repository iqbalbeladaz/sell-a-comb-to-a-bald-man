[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=sell-a-comb-to-a-bald-man)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/iqbalbeladaz/sell-a-comb-to-a-bald-man/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=sell-a-comb-to-a-bald-man)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/iqbalbeladaz/sell-a-comb-to-a-bald-man/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=sell-a-comb-to-a-bald-man)

# Sell a Comb to a Bald Man in One Line

My entry for the make.fun bounty `u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`
("Sell a Comb to a Bald Man in One Line", $2, deadline 5 December 2026 21:00 WIB).
One line, at most 199 characters, that sells something absurd to the person
who needs it least — judged head-to-head by a house AI judge on conviction,
comic timing, originality and economy of words.

## The line

> Raincoat for a fish, $14.99 — seam-sealed, dries in seconds, guaranteed to keep you dry in the rain. Even the ocean has wet days.

Why this line: a dead-straight pitch for the wettest customer alive. It
names the thing and the price, gives real-sounding features (seam-sealed,
dries in seconds) and a guarantee, then lands the laugh in the last few
words. The humour comes from the mismatch itself — a raincoat for a
creature that lives in water — never from a bolted-on punchline. A fresh
pair rather than the comb retold, 129 characters of the 199 allowed,
nothing wasted.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library only,
  no network). It writes the line above, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.
  Deterministic: two runs write identical bytes. It refuses to write if the
  line ever falls outside the 1–199 character gate or spans more than one line.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
