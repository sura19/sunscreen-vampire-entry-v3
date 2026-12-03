# Sell Sunscreen to a Vampire — make.fun entry v3

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/sura19/sunscreen-vampire-entry-v3/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/sura19/sunscreen-vampire-entry-v3/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire:

> One bottle of SPF 50, one vampire, one lifetime guarantee — and at 600 years old, I fully intend to collect.

108 characters, one line. The twist is the vampire's own problem turned
around: immortality makes a lifetime guarantee the best deal in the store,
and a 600-year-old fully intends to collect on it. Vampire and SPF 50 are
both named in the line — no coffin, mirror, or garlic joke, and no repeat
of v1's daylight loophole or v2's fear of an empty bottle.

v1 scored 55.75% in round 1; v2 fell to 39.27% in round 2 by only reframing
the same SPF joke. v3 takes a wholly new angle — the warranty — with one
specific, unexpected detail at the end.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the line deterministically
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the
grader), and self-checks the 1–199 character, single-line gate before writing.

```sh
node main.ts
```

Output: one line, 108 characters, byte-identical on every run.

## License

MIT — see [LICENSE](LICENSE).
