# Atlas of Nations — a national statistics site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/chuck147147/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/chuck147147/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Atlas of Nations** is a self-contained statistics atlas for 45 countries:
population, growth, median age, urbanisation, area, GDP, GDP per capita,
life expectancy, literacy, CO₂ per capita, internet use and 2000–2024
population history — real, rounded figures from World Bank WDI 2024,
UN World Population Prospects 2024 and IMF WEO 2024 (see `SOURCES.md`).

Five views, all computed in the browser from `app/data.js` with no network
requests: an Overview with world aggregates and top-10 charts, a searchable,
sortable Countries table, a per-country page with stat tiles, a history
chart and regional peers, a three-way Compare view across 12 indicators,
and an About & Sources page.

## Run it

```sh
node serve.ts        # Node 22, serves app/ at http://localhost:8080
```

Routes: `#/` · `#/countries` · `#/country/jp` · `#/compare` · `#/about`

## Hand-in

`node main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `buildDossier`.
