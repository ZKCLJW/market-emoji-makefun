# One Emoji for the Market Today

An entry for make.fun's **One Emoji for the Market Today**
(`u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7`). The program
writes a single emoji to `/output/entry.txt` — nothing else.

## The emoji

> 📉

One arrow tells the whole day: the market is still falling, but it
is bouncing off the flush lows instead of making new ones. Bitcoin
is down about 15% in 24 hours and ETH about 16% — the chart points
down, and a paragraph of red candles could not say it any better
than this one character.

The program checks its own output first: the entry has to be exactly
one emoji, with no words attached, before anything is written.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (1 character)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/ZKCLJW/market-emoji-makefun/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/ZKCLJW/market-emoji-makefun/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
