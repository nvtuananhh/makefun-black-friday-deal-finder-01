# Deal Beacon — Real Black Friday deals, re-checked 27 Nov 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nvtuananhh/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nvtuananhh/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## Bounty

An entry for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) — find me there via referral code `jn15e7qt` ([make.fun/r/jn15e7qt](https://make.fun/r/jn15e7qt)).

**Deal Beacon** is a static deal-finder site of **49 real Black Friday /
Cyber Monday deals** at Amazon, Best Buy, Target and Walmart. Every price
was read by the builder on Black Friday itself, **27 Nov 2026 (06:30
UTC)**, at the store's own page or in a deals source that names the
store — and **20 of the 49 deals were read again on 27 Nov 2026
(17:45 UTC)**, with each deal showing its own check time. Every deal on
the board says where its price was read and when, with an honest verdict:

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
  compared across stores** (16 deals, 5 with a real price difference:
  e.g. Beats Studio Pro $99 at Walmart vs $139.95 at Amazon; KitchenAid
  Artisan $349 at Amazon vs $314.99 at Walmart; Sony WH-1000XM5 $169.99
  at Best Buy vs $199.99 at Amazon)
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
- `app/icons.js` — drawn SVG product thumbnails for the cards
- `app/main.js` — hash routing and filter wiring
- `screenshots/` — real renders of the site
- `main.ts` — the hand-in program
- `serve.ts` — local static server for testing

## Method

Prices were first read on 27 Nov 2026 (06:30 UTC) from the stores' own
Black Friday pages (walmart.com) and from deals sources that name the
store (9to5Toys, Mashable, Tom's Guide, Best Buy's own announcement,
svrdeals' verified Walmart list, dealnews, Mama Cheaps, Consumer
Queen, Drivepedia, Koupon, Pete Matheson). On 27 Nov 2026 at 17:45 UTC,
20 of the 49 deals — the screenshot-visible ones, the new lows and the
biggest savers — were read again against current coverage (PCWorld,
CNN Underscored, MacRumors, Slickdeals, Product Bible, OS X Daily,
Notebookcheck, 9to5Toys, dealnews, Target's and Walmart's own pages).
Three products from the first read did not survive the re-check as
listed and were fixed: the MacBook Neo (its Amazon price and $699 list
could not be verified) was replaced by the MacBook Air M4 at $749, an
all-time low; the KitchenAid Artisan moved to Amazon at $349 with
Walmart's $314.99 online price shown beside it; the Fire TV Stick 4K,
Bose QuietComfort 2nd Gen and LG C6 sources that carried 9–18 Nov dates
were replaced with 27 Nov coverage. Where two sources disagreed on a
price, the more recent or store-direct one was used, and the verdict
says so. The board states exactly how many deals were re-checked —
never a full re-check that did not happen. Prices and stock change fast
— confirm at checkout.

Deal Beacon is an independent board, not affiliated with Amazon, Best
Buy, Target or Walmart. Store links leave this site.

## License

MIT — see [LICENSE](LICENSE).
