[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-vocaine/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-vocaine/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Meridian Statistics

A national statistics site for [make.fun's best national statistics site bounty](https://make.fun/c/best-national-statistics-site-20261126-0539): GDP, population, inflation, unemployment and life expectancy for twelve major economies — every figure with its source and year, ready to compare.

## What it does

- **Countries** (`#/`): search and browse all twelve countries as cards with key figures.
- **Compare** (`#/compare`): pick 2–4 countries, switch between six indicators, and see grouped bar charts plus a full table where the best value in each row is highlighted.
- **Rankings** (`#/rankings`): sort all twelve countries on any indicator, with a Top 8 bar chart.
- **Country profile** (`#/country/USA`): key facts, a 2019–2024 GDP per capita trend chart, and every indicator with its rank, source and year.
- **Sources & methods** (`#/sources`): where every number comes from and how to read it.

Figures: World Bank World Development Indicators, IMF World Economic Outlook (Oct 2025), UN World Population Prospects 2024, ILO modelled estimates.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network requests, no framework. `main.ts` hands it in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Layout

- `app/index.html` — page shell, header, footer
- `app/style.css` — all styling (teal + amber on warm paper)
- `app/data.js` — the dataset: 12 countries × 6 indicators, with sources and years
- `app/charts.js` — hand-drawn SVG charts (bars, ranked bars, trend line)
- `app/views.js` — page renderers for the five routes
- `app/main.js` — hash router and control wiring
- `screenshots/` — real browser renders of the site (cover first)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
