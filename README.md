# The World in One Day

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/jakiww/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/jakiww/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

One image summing up the world's news of **Sunday, 29 November 2026**, for the
[make.fun bounty](https://make.fun/bounty/news-image-20261129).

## The image

A broadsheet front page — masthead **THE WORLD IN ONE DAY**, the date
**SUNDAY, 29 NOVEMBER 2026**, and six illustrated panels in a two-by-three
grid, each with a short headline and one factual detail line:

1. **SPAIN VOTES** — Sanchez fights to hold power as polls tip PP and Vox to win.
2. **PUTIN TALKS** — US envoys meet Putin in Moscow; Kushner says no nuclear weapons pledge.
3. **BLACK FRIDAY RECORD** — US shoppers spend $13.1 billion online, up 11% on last year.
4. **LA EARTHQUAKE** — Magnitude 5.0 off Manhattan Beach; LAX windows break, no major damage.
5. **EL NINO FLOODS** — 34 dead in Ecuador, 47,000 affected; waist-high water in Piura.
6. **GAZA AID WORKERS KILLED** — Israeli strike kills two MSF watchmen at a Gaza City clinic.

Every story was checked against live reporting (Reuters, Al Jazeera/AFP, USGS)
before it went on the page.

## Stories and sources

| # | Story | Source |
|---|-------|--------|
| 1 | Spain votes in a snap general election; Sanchez fights to hold power | Reuters, 29 Nov 2026 |
| 2 | US envoys Kushner and Witkoff meet Putin in Moscow | Nexus Europa, 29 Nov 2026 |
| 3 | Black Friday online spending hits a record $13.1 billion | Reuters / Adobe Analytics, 28 Nov 2026 |
| 4 | Magnitude 5.0 earthquake off Manhattan Beach, Los Angeles | USGS, 28 Nov 2026 |
| 5 | El Nino floods: 34 dead in Ecuador, 47,000 affected | Al Jazeera / AFP, 28 Nov 2026 |
| 6 | Israeli strike kills two MSF watchmen at a Gaza City clinic | Reuters / MSF, 28 Nov 2026 |

## How it works

`main.ts` (Node 22, standard library only) copies the finished front page,
`entry.png` — a 1024×1024 JPEG, 257,146 bytes — to `/output/entry.png` and
checks the copy against the gate's limits (at most 1 MiB, at most 1024×1024).
The copy is byte for byte the same on every run, and the program needs no
network.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
