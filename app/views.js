// One render function per view. Each takes the <main> element, fills it, and wires its own controls.
// Every figure on every page is computed from data.js — nothing is hard-coded twice.

import {
  COUNTRIES,
  HISTORY_YEARS,
  REGIONS,
  SOURCES,
  WORLD,
  byCode,
  density,
  fmtGdp,
  fmtGdpShort,
  fmtInt,
  fmtPop,
  fmtPopShort,
  fmtSignedPct,
  fmtUsd,
} from './data.js';
import { groupedBars, hbarChart, lineChart, versusBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const sourceLine = `<p class="source">Source: ${esc(SOURCES)}. Figures rounded.</p>`;

function statTile(label, value, note = '') {
  return `<div class="tile"><span class="tile-label">${esc(label)}</span><span class="tile-value">${esc(value)}</span>${note ? `<span class="tile-note">${esc(note)}</span>` : ''}</div>`;
}

// ---------------------------------------------------------------- Overview

export function renderOverview(app) {
  const byPop = [...COUNTRIES].sort((a, b) => b.population - a.population);
  const topPop = byPop.slice(0, 10);
  const topRich = [...COUNTRIES].sort((a, b) => b.gdpPerCapitaUsd - a.gdpPerCapitaUsd).slice(0, 10);
  const fastest = [...COUNTRIES].sort((a, b) => b.popGrowthPct - a.popGrowthPct).slice(0, 5);

  const regionCards = REGIONS.map((region) => {
    const members = COUNTRIES.filter((c) => c.region === region);
    const pop = members.reduce((s, c) => s + c.population, 0);
    const gdp = members.reduce((s, c) => s + c.gdpUsdBillions, 0);
    return `<a class="region-card" href="#/countries" data-region-link="${esc(region)}">
<span class="region-name">${esc(region)}</span>
<span class="region-fig">${members.length} countries</span>
<span class="region-fig">${fmtPop(pop)}</span>
<span class="region-fig">${fmtGdp(gdp)}</span>
</a>`;
  }).join('');

  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  const spot = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name))[dayOfYear % COUNTRIES.length];

  app.innerHTML = `
<section class="hero">
  <h1>Atlas of Nations</h1>
  <p class="hero-sub">The world in numbers — population, economies and everyday life for ${COUNTRIES.length} countries, from the standard international sources.</p>
  <div class="world-cards">
    ${statTile('World population', fmtPop(WORLD.population), 'people on Earth, 2024')}
    ${statTile('World GDP', fmtGdp(WORLD.gdpUsdBillions), 'all economies combined')}
    ${statTile('World life expectancy', WORLD.lifeExpectancy.toFixed(1) + ' years', 'at birth, both sexes')}
    ${statTile('Countries covered', String(COUNTRIES.length), 'across ' + REGIONS.length + ' regions')}
  </div>
</section>

<div class="two-col">
  <section class="panel">
    <h2>Largest populations</h2>
    ${hbarChart(topPop.map((c) => ({ label: c.name, value: c.population, display: fmtPopShort(c.population) })))}
  </section>
  <section class="panel">
    <h2>Richest per person</h2>
    <p class="panel-note">GDP per capita, 2024</p>
    ${hbarChart(topRich.map((c) => ({ label: c.name, value: c.gdpPerCapitaUsd, display: fmtUsd(c.gdpPerCapitaUsd) })), { color: '#c77400' })}
  </section>
</div>

<section class="panel">
  <h2>The world by region</h2>
  <div class="region-grid">${regionCards}</div>
</section>

<div class="two-col">
  <section class="panel spotlight">
    <h2>Country spotlight</h2>
    <p class="spot-name"><a href="#/country/${spot.code}">${esc(spot.name)}</a></p>
    <p class="spot-line">${esc(spot.capital)} · ${esc(spot.region)}</p>
    <div class="spot-grid">
      ${statTile('Population', fmtPop(spot.population))}
      ${statTile('GDP', fmtGdp(spot.gdpUsdBillions))}
      ${statTile('GDP per capita', fmtUsd(spot.gdpPerCapitaUsd))}
      ${statTile('Life expectancy', spot.lifeExpectancy.toFixed(1) + ' yrs')}
      ${statTile('Median age', spot.medianAge.toFixed(1) + ' yrs')}
      ${statTile('Internet users', spot.internetPct + '%')}
    </div>
    <p><a href="#/country/${spot.code}">See the full ${esc(spot.name)} profile &rarr;</a></p>
  </section>
  <section class="panel">
    <h2>Fastest growing</h2>
    <p class="panel-note">Population growth per year, 2024</p>
    <ol class="rank-list">
      ${fastest.map((c) => `<li><a href="#/country/${c.code}">${esc(c.name)}</a><span>${fmtSignedPct(c.popGrowthPct)}</span></li>`).join('')}
    </ol>
    <p class="panel-note">Slowest: ${[...COUNTRIES].sort((a, b) => a.popGrowthPct - b.popGrowthPct).slice(0, 3).map((c) => `${esc(c.name)} ${fmtSignedPct(c.popGrowthPct)}`).join(', ')} — populations now shrinking.</p>
  </section>
</div>
${sourceLine}`;

  app.querySelectorAll('[data-region-link]').forEach((el) => {
    el.addEventListener('click', () => {
      countriesState.region = el.getAttribute('data-region-link');
    });
  });
}

// ---------------------------------------------------------------- Countries

const countriesState = { search: '', region: 'All', sortKey: 'population', sortDir: -1 };

const SORTABLE = [
  { key: 'name', label: 'Country' },
  { key: 'capital', label: 'Capital' },
  { key: 'region', label: 'Region' },
  { key: 'population', label: 'Population' },
  { key: 'gdpUsdBillions', label: 'GDP' },
  { key: 'gdpPerCapitaUsd', label: 'GDP per capita' },
  { key: 'lifeExpectancy', label: 'Life expectancy' },
  { key: 'medianAge', label: 'Median age' },
];

export function renderCountries(app) {
  const s = countriesState;
  const q = s.search.trim().toLowerCase();
  let rows = COUNTRIES.filter(
    (c) =>
      (s.region === 'All' || c.region === s.region) &&
      (q === '' || c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q)),
  );
  rows = [...rows].sort((a, b) => {
    const av = a[s.sortKey];
    const bv = b[s.sortKey];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return cmp * s.sortDir;
  });

  const chips = ['All', ...REGIONS]
    .map(
      (r) =>
        `<button type="button" class="chip${r === s.region ? ' chip-on' : ''}" data-region="${esc(r)}">${esc(r)}</button>`,
    )
    .join('');

  const head = SORTABLE.map((col) => {
    const arrow = s.sortKey === col.key ? (s.sortDir === 1 ? ' ▲' : ' ▼') : '';
    return `<th><button type="button" class="th-sort" data-sort="${col.key}">${col.label}${arrow}</button></th>`;
  }).join('');

  const body = rows
    .map(
      (c) => `<tr>
<td><a href="#/country/${c.code}">${esc(c.name)}</a></td>
<td>${esc(c.capital)}</td>
<td>${esc(c.region)}</td>
<td class="num">${fmtPop(c.population)}</td>
<td class="num">${fmtGdpShort(c.gdpUsdBillions)}</td>
<td class="num">${fmtUsd(c.gdpPerCapitaUsd)}</td>
<td class="num">${c.lifeExpectancy.toFixed(1)}</td>
<td class="num">${c.medianAge.toFixed(1)}</td>
</tr>`,
    )
    .join('');

  app.innerHTML = `
<section class="page-head">
  <h1>Countries</h1>
  <p>Search, filter and sort all ${COUNTRIES.length} countries. Select a country for its full profile.</p>
</section>
<div class="controls">
  <label class="search-label">Search <input id="country-search" type="search" placeholder="Country or capital…" value="${esc(s.search)}"></label>
  <div class="chips" role="group" aria-label="Filter by region">${chips}</div>
</div>
<p class="count-line" id="country-count">${rows.length} countries</p>
<div class="table-wrap">
<table class="data-table">
<thead><tr>${head}</tr></thead>
<tbody>${body || '<tr><td colspan="8">No country matches that search.</td></tr>'}</tbody>
</table>
</div>
${sourceLine}`;

  const search = app.querySelector('#country-search');
  search.addEventListener('input', () => {
    countriesState.search = search.value;
    renderCountries(app);
    const again = app.querySelector('#country-search');
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  app.querySelectorAll('[data-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      countriesState.region = btn.getAttribute('data-region');
      renderCountries(app);
    });
  });
  app.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (countriesState.sortKey === key) countriesState.sortDir *= -1;
      else {
        countriesState.sortKey = key;
        countriesState.sortDir = typeof COUNTRIES[0][key] === 'string' ? 1 : -1;
      }
      renderCountries(app);
    });
  });
}

// ---------------------------------------------------------------- Country page

export function renderCountry(app, code) {
  const c = byCode(code);
  if (!c) {
    app.innerHTML = `
<section class="page-head"><h1>Country not found</h1>
<p>There is no country with the code “${esc(code)}” in this atlas. <a href="#/countries">Browse all countries</a>.</p></section>`;
    return;
  }
  const dens = density(c);
  const peers = COUNTRIES.filter((o) => o.region === c.region && o.code !== c.code).sort(
    (a, b) => b.population - a.population,
  );

  const tiles = [
    ['Population', fmtPop(c.population), fmtSignedPct(c.popGrowthPct) + ' per year'],
    ['Capital', c.capital, c.region],
    ['Median age', c.medianAge.toFixed(1) + ' years', 'world: ' + WORLD.medianAge.toFixed(1)],
    ['Urban population', c.urbanPct + '%', 'live in towns and cities'],
    ['Land area', fmtInt(c.areaKm2) + ' km²', ''],
    ['Population density', (dens >= 100 ? fmtInt(dens) : dens.toFixed(1)) + ' per km²', 'computed from population ÷ area'],
    ['GDP', fmtGdp(c.gdpUsdBillions), fmtSignedPct(c.gdpGrowthPct) + ' growth in 2024'],
    ['GDP per capita', fmtUsd(c.gdpPerCapitaUsd), 'world: ' + fmtUsd(WORLD.gdpPerCapitaUsd)],
    ['Life expectancy', c.lifeExpectancy.toFixed(1) + ' years', 'world: ' + WORLD.lifeExpectancy.toFixed(1)],
    ['Literacy rate', c.literacyPct + '%', 'adult literacy'],
    ['CO₂ per capita', c.co2PerCapitaTonnes.toFixed(1) + ' tonnes', 'energy-related emissions'],
    ['Internet users', c.internetPct + '%', 'of the population online'],
  ];

  const vsRows = [
    { label: 'GDP per capita', a: c.gdpPerCapitaUsd, b: WORLD.gdpPerCapitaUsd, aDisplay: fmtUsd(c.gdpPerCapitaUsd), bDisplay: fmtUsd(WORLD.gdpPerCapitaUsd) },
    { label: 'Life expectancy', a: c.lifeExpectancy, b: WORLD.lifeExpectancy, aDisplay: c.lifeExpectancy.toFixed(1), bDisplay: WORLD.lifeExpectancy.toFixed(1) },
    { label: 'Internet users', a: c.internetPct, b: WORLD.internetPct, aDisplay: c.internetPct + '%', bDisplay: WORLD.internetPct + '%' },
  ];

  app.innerHTML = `
<p class="back"><a href="#/countries">&larr; All countries</a></p>
<section class="page-head">
  <h1>${esc(c.name)}</h1>
  <p class="country-line">${esc(c.capital)} · ${esc(c.region)} · population ${fmtPop(c.population)}</p>
</section>
<div class="tile-grid">${tiles.map((t) => statTile(t[0], t[1], t[2])).join('')}</div>

<section class="panel">
  <h2>Population, 2000–2024</h2>
  ${lineChart(c.popHistory, HISTORY_YEARS, (v) => fmtPopShort(v))}
  <p class="panel-note">Population in millions at each census benchmark year.</p>
</section>

<section class="panel">
  <h2>${esc(c.name)} vs the world average</h2>
  <p class="legend"><span class="swatch swatch-teal"></span> ${esc(c.name)} &nbsp; <span class="swatch swatch-grey"></span> World average</p>
  ${versusBars(vsRows)}
</section>

<section class="panel">
  <h2>Regional peers — ${esc(c.region)}</h2>
  <div class="table-wrap">
  <table class="data-table">
  <thead><tr><th>Country</th><th>Population</th><th>GDP per capita</th><th>Life expectancy</th></tr></thead>
  <tbody>
  ${peers.map((p) => `<tr><td><a href="#/country/${p.code}">${esc(p.name)}</a></td><td class="num">${fmtPop(p.population)}</td><td class="num">${fmtUsd(p.gdpPerCapitaUsd)}</td><td class="num">${p.lifeExpectancy.toFixed(1)}</td></tr>`).join('') || '<tr><td colspan="4">No other countries from this region are covered.</td></tr>'}
  </tbody></table>
  </div>
</section>
${sourceLine}`;
}

// ---------------------------------------------------------------- Compare

const compareState = { codes: ['cn', 'us', 'in'] };

const INDICATORS = [
  { label: 'Population', get: (c) => c.population, show: (c) => fmtPop(c.population), better: 'high' },
  { label: 'Population growth / yr', get: (c) => c.popGrowthPct, show: (c) => fmtSignedPct(c.popGrowthPct), better: 'high' },
  { label: 'GDP', get: (c) => c.gdpUsdBillions, show: (c) => fmtGdp(c.gdpUsdBillions), better: 'high' },
  { label: 'GDP per capita', get: (c) => c.gdpPerCapitaUsd, show: (c) => fmtUsd(c.gdpPerCapitaUsd), better: 'high' },
  { label: 'GDP growth 2024', get: (c) => c.gdpGrowthPct, show: (c) => fmtSignedPct(c.gdpGrowthPct), better: 'high' },
  { label: 'Life expectancy', get: (c) => c.lifeExpectancy, show: (c) => c.lifeExpectancy.toFixed(1) + ' yrs', better: 'high' },
  { label: 'Median age', get: (c) => c.medianAge, show: (c) => c.medianAge.toFixed(1) + ' yrs', better: 'high' },
  { label: 'Urban population', get: (c) => c.urbanPct, show: (c) => c.urbanPct + '%', better: 'high' },
  { label: 'Literacy rate', get: (c) => c.literacyPct, show: (c) => c.literacyPct + '%', better: 'high' },
  { label: 'Internet users', get: (c) => c.internetPct, show: (c) => c.internetPct + '%', better: 'high' },
  { label: 'CO₂ per capita', get: (c) => c.co2PerCapitaTonnes, show: (c) => c.co2PerCapitaTonnes.toFixed(1) + ' t', better: 'low' },
  { label: 'Land area', get: (c) => c.areaKm2, show: (c) => fmtInt(c.areaKm2) + ' km²', better: 'high' },
];

export function renderCompare(app) {
  const chosen = compareState.codes.map(byCode).filter(Boolean);
  const options = (selected) =>
    COUNTRIES.map(
      (c) => `<option value="${c.code}"${c.code === selected ? ' selected' : ''}>${esc(c.name)}</option>`,
    ).join('');

  const selects = compareState.codes
    .map(
      (code, i) => `<label class="compare-pick">Country ${i + 1}
<select data-compare="${i}">${options(code)}</select></label>`,
    )
    .join('');

  const head = chosen.map((c) => `<th><a href="#/country/${c.code}">${esc(c.name)}</a></th>`).join('');
  const body = INDICATORS.map((ind) => {
    const values = chosen.map(ind.get);
    const best = ind.better === 'high' ? Math.max(...values) : Math.min(...values);
    const cells = chosen
      .map((c) => `<td class="num${ind.get(c) === best ? ' best' : ''}">${ind.show(c)}</td>`)
      .join('');
    return `<tr><th scope="row">${ind.label}</th>${cells}</tr>`;
  }).join('');

  const chartGroups = [
    { metric: 'GDP per capita', maxDisplay: fmtUsd(Math.max(...chosen.map((c) => c.gdpPerCapitaUsd))), bars: chosen.map((c) => ({ label: c.name, value: c.gdpPerCapitaUsd, display: fmtUsd(c.gdpPerCapitaUsd) })) },
    { metric: 'Life expectancy (years)', maxDisplay: Math.max(...chosen.map((c) => c.lifeExpectancy)).toFixed(1), bars: chosen.map((c) => ({ label: c.name, value: c.lifeExpectancy, display: c.lifeExpectancy.toFixed(1) })) },
    { metric: 'Median age (years)', maxDisplay: Math.max(...chosen.map((c) => c.medianAge)).toFixed(1), bars: chosen.map((c) => ({ label: c.name, value: c.medianAge, display: c.medianAge.toFixed(1) })) },
    { metric: 'Internet users (%)', maxDisplay: Math.max(...chosen.map((c) => c.internetPct)) + '%', bars: chosen.map((c) => ({ label: c.name, value: c.internetPct, display: c.internetPct + '%' })) },
  ];

  app.innerHTML = `
<section class="page-head">
  <h1>Compare countries</h1>
  <p>Pick two or three countries and read them side by side. The strongest figure in each row is highlighted — for CO₂ per person, the lowest counts as best.</p>
</section>
<div class="compare-picks">${selects}</div>
<div class="table-wrap">
<table class="data-table compare-table">
<thead><tr><th>Indicator</th>${head}</tr></thead>
<tbody>${body}</tbody>
</table>
</div>
<section class="panel">
  <h2>At a glance</h2>
  <p class="panel-note">Each measure is scaled to its own largest value, shown in brackets.</p>
  ${groupedBars(chartGroups)}
</section>
${sourceLine}`;

  app.querySelectorAll('[data-compare]').forEach((sel) => {
    sel.addEventListener('change', () => {
      compareState.codes[Number(sel.getAttribute('data-compare'))] = sel.value;
      renderCompare(app);
    });
  });
}

// ---------------------------------------------------------------- About

export function renderAbout(app) {
  app.innerHTML = `
<section class="page-head">
  <h1>About &amp; Sources</h1>
  <p>What this atlas is, and exactly where every figure comes from.</p>
</section>
<section class="panel prose">
  <h2>The atlas</h2>
  <p>Atlas of Nations is a compact statistical reference for ${COUNTRIES.length} countries across ${REGIONS.length} regions. It brings together the headline numbers a reader usually wants first — how many people, how rich, how long-lived, how connected — and puts every country on the same footing so the figures can be compared honestly. The overview ranks and summarises; the country pages profile; the compare view puts rivals side by side.</p>
  <h2>Sources</h2>
  <ul>
    <li><strong>World Bank, World Development Indicators (2024 release)</strong> — GDP and GDP per capita, GDP growth, urban population, literacy, internet use, land area and CO₂ emissions per capita.</li>
    <li><strong>United Nations, World Population Prospects (2024 revision)</strong> — population totals and history (2000–2024), population growth, median age and life expectancy, including the world aggregates.</li>
    <li><strong>IMF, World Economic Outlook (October 2024)</strong> — cross-checks for 2024 GDP levels where the Bank and Fund series differ.</li>
  </ul>
  <h2>How to read the figures</h2>
  <p>All figures are for 2024 unless a chart says otherwise, and all are rounded — populations to the nearest million, GDP to the nearest billion dollars. GDP per capita is GDP divided by population and matches the published series to within rounding. Population density on each country page is computed from that page's own population and land area. “World average” life expectancy, median age and internet use are the UN and World Bank global aggregates, not averages of the countries listed here.</p>
  <h2>How it is made</h2>
  <p>Every chart on this site is an inline SVG drawn by the site's own JavaScript from the same dataset the tables use — no chart library, no images, and no network requests: the whole atlas works from its own files. Change the data and every chart, ranking and comparison changes with it.</p>
</section>
${sourceLine}`;
}

// ---------------------------------------------------------------- Missing

export function renderMissing(app) {
  app.innerHTML = `
<section class="page-head"><h1>Page not found</h1>
<p>There is nothing at this address. Try the <a href="#/">overview</a> or the <a href="#/countries">country list</a>.</p></section>`;
}
