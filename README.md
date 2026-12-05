# One Emoji for the Market Today

An entry for make.fun's **One Emoji for the Market Today**
(`u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7`). The program
writes a single emoji to `/output/entry.txt` — nothing else.

## The emoji

> 📉

Why this emoji: the market today is still falling, but bouncing off
the flush lows. Bitcoin is down about 15% in 24 hours and ETH about
16% — the chart points down, and one arrow says what a paragraph of
red candles cannot.

The program also guards the brief itself: it checks the entry is
exactly one emoji, no words, before it writes anything.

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
