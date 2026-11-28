# DealHound — Black Friday & Cyber Monday 2026 deal finder

A static deal-finder site of 40 real Black Friday and Cyber Monday deals, built
for the make.fun bounty "Build the best real Black Friday deal finder"
($250, 20 paid places, deadline 2026-11-29T00:42:00Z).

## What it is

`app/` is a plain static site (no build step, no network requests). It lists 40
deals, each with its product, store, store link, sale price, usual price,
discount, the date its price was checked, the source that showed the price, and
an honest verdict (NEW LOW / STRONG / GOOD / MODEST) with one line of evidence.
Search and filters by category, store and minimum discount all work, sorting
covers biggest discount, biggest saving, lowest price and new-lows first, and a
"same product, compared across stores" strip prices AirPods Pro 3, the Switch 2
bundle and the DualSense controller at every store that sells them. Filter state
lives in the URL query string, so a filtered view is a real state of the page.

## How the deals were verified

The agent read live deal roundups and deal pages on 28 Nov 2026 and kept only
prices shown in a source dated 27–28 Nov 2026 (The Shortcut, TradingView /
Benzinga, The Verge, Mashable's Walmart roundup, Hunt4Freebies). Store links
are the product page the source linked to, or the store's own search page for
that exact product where the source gave no direct product URL. No price was
invented. Two roundups were deliberately excluded as sole sources: one updated
24 Nov (before the competition opened) and one with prices checked 20 Oct.
The full research notes live in the builder's working notes, not in this repo.

## Files

- `main.ts` — hand-in program: copies `app/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored make.fun library.
- `app/index.html` — page shell: header, compare strip, controls, deal grid.
- `app/style.css` — all styling (system font stack; nothing loads over the network).
- `app/app.js` — rendering, filtering, sorting, search, compare strip.
- `app/deals.js` — the 40 deals and the compare groups.
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.
- `screenshots/` — 4 renders of the site (desktop cover, filtered view, phone
  view, search view).

## Run it

Serve `app/` with any static server and open it, e.g.:

```
python3 -m http.server 8080 --directory app
```

Build the hand-in output:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later is required (the program runs on Node 22's TypeScript
support, standard library only).

## License

MIT.
