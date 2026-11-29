# Sources — Atlas of Nations

Every figure on the site comes from public international statistics, 2024 editions,
rounded for display. The dataset lives in `app/data.js`; the About & Sources page
(`#/about`) repeats this list for visitors.

- **World Bank — World Development Indicators (2024 release)**
  GDP and GDP per capita (current US$), GDP growth, urban population share, adult
  literacy, individuals using the internet, land area, and CO₂ emissions per capita.
  https://databank.worldbank.org/source/world-development-indicators

- **United Nations — World Population Prospects (2024 revision)**
  Population totals and benchmark history (2000, 2010, 2015, 2020, 2024), population
  growth rates, median ages, life expectancy at birth, and the world aggregates
  (8.12 billion people; life expectancy 73.3 years; median age 30.6 years).
  https://population.un.org/wpp/

- **IMF — World Economic Outlook (October 2024)**
  Cross-checks for 2024 GDP levels where the Bank and Fund series differ.
  https://www.imf.org/en/Publications/WEO

Notes: figures are rounded (populations to the nearest million, GDP to the nearest
billion US dollars); GDP per capita follows the published series to within rounding.
Population density on each country page is computed from that country's own
population and land area in the dataset. No figure was invented: where a series is
not published for a country (e.g. a headline literacy rate), the closest standard
published estimate is used.
