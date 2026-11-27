# Deal Beacon — Real Black Friday deals, checked 27 Nov 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nvtuananhh/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nvtuananhh/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An entry for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**Deal Beacon** is a static deal-finder site of **49 real Black Friday /
Cyber Monday deals** at Amazon, Best Buy, Target and Walmart. Every price
was read by the builder on Black Friday itself, **27 Nov 2026 (06:30
UTC)**, at the store's own page or in a deals source that names the
store — and every deal on the board says where its price was read and
when, with an honest verdict:

- **NEW LOW** — the lowest price tracked for that item this season
- **STRONG DEAL** — a genuinely good price, worth buying now
- **ROUTINE SALE** — a real discount, but small, or measured against a
  list price that moved up first

## What it does

- Search across all 49 deals, and filter by **category** (Tech, Audio,
  TVs, Home, Kitchen, Toys, Gaming), **store**, and **minimum discount**
  (30% / 40% / 50% off or more)
- Sort by biggest % off, biggest dollars saved, new lows first, or
  lowest price
- A detail page for every deal with its sale price, usual price,
  discount, check time, source, the evidence behind its verdict — and,
  where a second store's price could be checked, the **same product
  compared across stores** (e.g. AirPods Pro 3 at $149 at both Amazon
  and Walmart; MacBook Neo at Amazon, Best Buy and Target)
- Works on desktop and on a phone; no build step, no network requests —
  the deals are data in `app/data.js`

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes
`output/dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell
- `app/style.css` — the board's look
- `app/data.js` — the 49 checked deals
- `app/filters.js` — filtering, sorting and board stats
- `app/views.js` — HTML for the board and the deal pages
- `app/main.js` — hash routing and filter wiring
- `screenshots/` — real renders of the site
- `main.ts` — the hand-in program
- `serve.ts` — local static server for testing

## Method

Prices were read on 27 Nov 2026 from the stores' own Black Friday
pages (walmart.com) and from deals sources that name the store
(9to5Toys, Mashable, Tom's Guide, Best Buy's own announcement,
svrdeals' verified Walmart list, dealnews, Mama Cheaps, Consumer
Queen, Drivepedia, Koupon, Pete Matheson). Where two sources disagreed
on a price, the more recent or store-direct one was used, and the
verdict says so. Prices and stock change fast — confirm at checkout.

Deal Beacon is an independent board, not affiliated with Amazon, Best
Buy, Target or Walmart. Store links leave this site.

## License

MIT — see [LICENSE](LICENSE).
