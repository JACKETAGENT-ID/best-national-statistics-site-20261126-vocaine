// Meridian Statistics — page renderers. Each function returns an HTML string
// for one hash route. All links are plain hash links; every control on the
// page is wired by the router in main.js after render.
import { COUNTRIES, INDICATORS, TREND_YEARS, countryByCode, formatValue, indicatorById, rankOf } from './data.js';
import { horizontalBars, trendLine, verticalBars } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sourceLine(indicator) {
  return `<p class="src">Source: ${esc(indicator.source)}, ${indicator.year}</p>`;
}

function statCard(label, value, unit, sub) {
  return `<div class="stat"><div class="stat-v">${esc(value)}</div><div class="stat-l">${esc(label)}</div><div class="stat-u">${esc(unit)}${sub ? ` · ${esc(sub)}` : ''}</div></div>`;
}

function countryCard(c) {
  const gdp = indicatorById('gdp');
  const life = indicatorById('life');
  return `<a class="card" href="#/country/${c.code}">
    <div class="card-top"><span class="chip">${esc(c.flag)}</span><span class="card-region">${esc(c.region)}</span></div>
    <h3>${esc(c.name)}</h3>
    <dl>
      <div><dt>GDP</dt><dd>$${formatValue(gdp, c.gdp)} bn</dd></div>
      <div><dt>Population</dt><dd>${formatValue(indicatorById('pop'), c.pop)} m</dd></div>
      <div><dt>Life expectancy</dt><dd>${formatValue(life, c.life)} yrs</dd></div>
    </dl>
    <span class="card-link">Full profile →</span>
  </a>`;
}

// ---- Home: picker, at-a-glance chart, country cards -----------------------
export function homeView(query) {
  const q = (query.get('q') || '').trim().toLowerCase();
  const list = q
    ? COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.code.toLowerCase() === q)
    : COUNTRIES;
  const gdp = indicatorById('gdp');
  const top5 = [...COUNTRIES].sort((a, b) => b.gdp - a.gdp).slice(0, 5).map((c, i) => ({
    label: c.name, value: c.gdp, best: i === 0, valueLabel: `$${formatValue(gdp, c.gdp)} bn`,
  }));
  return `<section class="hero">
    <p class="kicker">National statistics · 12 countries · 6 indicators</p>
    <h1>Every nation's numbers,<br>side by side.</h1>
    <p class="lede">Meridian Statistics puts GDP, population, inflation, unemployment and
    life expectancy for twelve major economies in one place — every figure with
    its source and year, ready to compare.</p>
    <form class="search" action="#/" method="get" onsubmit="return false">
      <label for="q">Find a country</label>
      <input id="q" name="q" type="search" placeholder="Try “Indonesia”, “Europe”, “USA”…" value="${esc(query.get('q') || '')}" autocomplete="off">
      <button type="button" data-action="search">Search</button>
    </form>
    <p class="hero-links"><a href="#/compare">Compare countries →</a><a href="#/rankings">World rankings →</a><a href="#/sources">Sources &amp; methods →</a></p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>The world at a glance</h2><p>Largest economies by GDP, 2024</p></div>
    ${horizontalBars(top5, 'Largest economies by GDP, 2024')}
    ${sourceLine(gdp)}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Pick a country</h2><p>${list.length} of ${COUNTRIES.length} countries${q ? ` matching “${esc(query.get('q'))}”` : ''}</p></div>
    ${list.length ? `<div class="grid">${list.map(countryCard).join('')}</div>` : `<p class="empty">No country matches that search. <a href="#/">Show all twelve →</a></p>`}
  </section>
  <section class="panel how">
    <h2>How to use Meridian</h2>
    <ol>
      <li><strong>Compare</strong> — pick 2 to 4 countries and see every indicator in grouped bar charts.</li>
      <li><strong>Rank</strong> — sort all twelve countries on any indicator, best first.</li>
      <li><strong>Profile</strong> — open a country for its key facts and its 2019–2024 GDP per capita trend.</li>
    </ol>
  </section>`;
}

// ---- Compare: 2-4 countries, grouped bars + full table --------------------
export function compareView(query) {
  const picked = (query.get('c') || 'USA,CHN,IDN,IND').split(',').map((s) => s.trim().toUpperCase()).filter((code) => countryByCode(code));
  const chosen = [...new Set(picked)].slice(0, 4);
  while (chosen.length < 2) chosen.push(COUNTRIES[chosen.length].code);
  const indId = indicatorById(query.get('i') || 'gdp').id;
  const ind = indicatorById(indId);
  const countries = chosen.map(countryByCode);
  const best = [...countries].sort((a, b) =>
    ind.lowerBetter ? a[indId] - b[indId] : b[indId] - a[indId])[0];
  const tabs = INDICATORS.map((i) =>
    `<a class="tab${i.id === indId ? ' on' : ''}" href="#/compare?c=${chosen.join(',')}&amp;i=${i.id}">${esc(i.label)}</a>`).join('');
  const boxes = COUNTRIES.map((c) => {
    const on = chosen.includes(c.code);
    return `<label class="pick${on ? ' on' : ''}"><input type="checkbox" data-code="${c.code}"${on ? ' checked' : ''} data-action="pick"> ${esc(c.name)}</label>`;
  }).join('');
  const rows = INDICATORS.map((i) => {
    const bestC = [...countries].sort((a, b) =>
      i.lowerBetter ? a[i.id] - b[i.id] : b[i.id] - a[i.id])[0];
    const cells = countries.map((c) =>
      `<td class="${c.code === bestC.code ? 'best' : ''}">${formatValue(i, c[i.id])}${c.code === bestC.code ? ' ★' : ''}</td>`).join('');
    return `<tr><th scope="row">${esc(i.label)} <span class="unit">${esc(i.unit)}</span></th>${cells}</tr>`;
  }).join('');
  return `<section class="panel">
    <div class="panel-head"><h2>Compare countries</h2><p>Pick 2 to 4 countries, then switch indicators. ★ marks the best value.</p></div>
    <div class="picks">${boxes}</div>
    <div class="tabs" role="tablist">${tabs}</div>
    <h3 class="chart-title">${esc(ind.label)} — ${esc(ind.unit)}, ${ind.year}</h3>
    ${verticalBars(countries, ind, best.code)}
    <p class="legend"><span class="sw amber"></span> Best value: ${esc(best.name)} · <span class="sw teal"></span> Others</p>
    ${sourceLine(ind)}
    <div class="table-wrap"><table class="cmp">
      <thead><tr><th scope="col">Indicator</th>${countries.map((c) => `<th scope="col">${esc(c.name)}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="src">Sources: IMF WEO Oct 2025; World Bank WDI; UN WPP 2024; ILO modelled estimates. Life expectancy is 2023; the rest are 2024.</p>
    <p><a href="#/rankings?i=${indId}">See the world ranking for ${esc(ind.label)} →</a></p>
  </section>`;
}

// ---- Rankings: sortable Top 12 table + chart ------------------------------
export function rankingsView(query) {
  const indId = indicatorById(query.get('i') || 'gdp').id;
  const ind = indicatorById(indId);
  const sort = query.get('sort') === 'name' ? 'name' : 'value';
  const dir = query.get('dir') === 'asc' ? 'asc' : 'desc';
  const rows = [...COUNTRIES].sort((a, b) => {
    if (sort === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    const d = ind.lowerBetter ? a[indId] - b[indId] : b[indId] - a[indId];
    return dir === 'asc' ? -d : d;
  });
  const tabs = INDICATORS.map((i) =>
    `<a class="tab${i.id === indId ? ' on' : ''}" href="#/rankings?i=${i.id}">${esc(i.label)}</a>`).join('');
  const nextDir = dir === 'asc' ? 'desc' : 'asc';
  const trs = rows.map((c, i) => {
    const r = sort === 'value' ? i + 1 : rankOf(c.code, indId);
    return `<tr${i === 0 && sort === 'value' ? ' class="first"' : ''}>
      <td class="rank">${sort === 'value' ? r : '—'}</td>
      <td><a href="#/country/${c.code}">${esc(c.name)}</a></td>
      <td>${esc(c.region)}</td>
      <td class="num">${formatValue(ind, c[indId])}</td>
      <td class="num">${sort === 'value' ? '' : `#${r}`}</td>
    </tr>`;
  }).join('');
  const chartRows = [...COUNTRIES].sort((a, b) =>
    ind.lowerBetter ? a[indId] - b[indId] : b[indId] - a[indId]).slice(0, 8).map((c, i) => ({
    label: c.name, value: c[indId], best: i === 0, valueLabel: formatValue(ind, c[indId]),
  }));
  return `<section class="panel">
    <div class="panel-head"><h2>World rankings</h2><p>All twelve countries on one indicator. Tap a column heading to sort.</p></div>
    <div class="tabs" role="tablist">${tabs}</div>
    <h3 class="chart-title">Top 8 — ${esc(ind.label)}, ${esc(ind.unit)}, ${ind.year}</h3>
    ${horizontalBars(chartRows, `Top 8 by ${ind.label}`)}
    <div class="table-wrap"><table class="rank">
      <thead><tr>
        <th scope="col">#</th>
        <th scope="col"><a href="#/rankings?i=${indId}&amp;sort=name&amp;dir=${sort === 'name' ? nextDir : 'asc'}">Country${sort === 'name' ? (dir === 'asc' ? ' ↑' : ' ↓') : ''}</a></th>
        <th scope="col">Region</th>
        <th scope="col" class="num"><a href="#/rankings?i=${indId}&amp;sort=value&amp;dir=${sort === 'value' ? nextDir : 'desc'}">${esc(ind.label)}${sort === 'value' ? (dir === 'desc' ? ' ↓' : ' ↑') : ''}<br><span class="unit head-unit">${esc(ind.unit)}</span></a></th>
        <th scope="col" class="num">Rank</th>
      </tr></thead>
      <tbody>${trs}</tbody>
    </table></div>
    ${sourceLine(ind)}
    <p class="src">${esc(ind.blurb)} ${ind.lowerBetter ? 'Lower is better.' : 'Higher is better.'} Rankings cover the twelve countries in this edition.</p>
  </section>`;
}

// ---- Country profile: key facts + trend + full indicator table ------------
export function profileView(code) {
  const c = countryByCode(code);
  if (!c) {
    return `<section class="panel"><h2>Country not found</h2><p class="empty">There is no “${esc(code)}” in this edition. <a href="#/">Browse all twelve countries →</a></p></section>`;
  }
  const gdpPc = indicatorById('gdpPc');
  const change = ((c.trend[5] - c.trend[0]) / c.trend[0]) * 100;
  const others = COUNTRIES.filter((x) => x.code !== c.code).slice(0, 3).map((x) => x.code);
  const rows = INDICATORS.map((i) =>
    `<tr><th scope="row">${esc(i.label)}</th><td class="num">${formatValue(i, c[i.id])} ${esc(i.unit)}</td><td class="num">#${rankOf(c.code, i.id)} of 12</td><td>${esc(i.source)}, ${i.year}</td></tr>`).join('');
  return `<section class="panel">
    <p class="crumb"><a href="#/">All countries</a> / ${esc(c.region)}</p>
    <div class="profile-head"><span class="chip big">${esc(c.flag)}</span><div><h2>${esc(c.name)}</h2><p class="sub">${esc(c.region)} · ${esc(c.note)}</p></div></div>
    <div class="stats">
      ${statCard('GDP', `$${formatValue(indicatorById('gdp'), c.gdp)} bn`, 'current US$, 2024', `#${rankOf(c.code, 'gdp')} of 12`)}
      ${statCard('GDP per capita', `$${formatValue(gdpPc, c.gdpPc)}`, 'current US$, 2024', `#${rankOf(c.code, 'gdpPc')} of 12`)}
      ${statCard('Population', `${formatValue(indicatorById('pop'), c.pop)} m`, 'people, 2024', `#${rankOf(c.code, 'pop')} of 12`)}
      ${statCard('Inflation', `${formatValue(indicatorById('inflation'), c.inflation)}%`, 'CPI, 2024', `#${rankOf(c.code, 'inflation')} of 12`)}
      ${statCard('Unemployment', `${formatValue(indicatorById('unemp'), c.unemp)}%`, 'labour force, 2024', `#${rankOf(c.code, 'unemp')} of 12`)}
      ${statCard('Life expectancy', `${formatValue(indicatorById('life'), c.life)} yrs`, 'at birth, 2023', `#${rankOf(c.code, 'life')} of 12`)}
    </div>
    <h3 class="chart-title">GDP per capita, 2019–2024 — ${change >= 0 ? '+' : ''}${change.toFixed(1)}% over five years</h3>
    ${trendLine(c.trend, TREND_YEARS, `GDP per capita trend for ${c.name}`)}
    ${sourceLine(gdpPc)}
    <h3 class="chart-title">All indicators</h3>
    <div class="table-wrap"><table class="prof">
      <thead><tr><th scope="col">Indicator</th><th scope="col" class="num">Value</th><th scope="col" class="num">Rank</th><th scope="col">Source &amp; year</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p><a class="btn" href="#/compare?c=${c.code},${others.join(',')}">Compare ${esc(c.name)} with ${others.map((x) => esc(countryByCode(x).name)).join(', ')} →</a></p>
  </section>`;
}

// ---- Sources & methodology -------------------------------------------------
export function sourcesView() {
  return `<section class="panel">
    <div class="panel-head"><h2>Sources &amp; methods</h2><p>Where every number comes from, and how to read it.</p></div>
    <h3>Sources</h3>
    <ul class="src-list">
      <li><strong>World Bank, World Development Indicators</strong> — GDP per capita (current US$) and the 2019–2024 trends. Release consulted November 2026.</li>
      <li><strong>IMF, World Economic Outlook, October 2025</strong> — GDP (current US$ billions) and average consumer-price inflation, 2024.</li>
      <li><strong>United Nations, World Population Prospects 2024</strong> — population (mid-year 2024) and life expectancy at birth (2023).</li>
      <li><strong>ILO, modelled estimates, November 2024</strong> — unemployment as a share of the labour force, 2024.</li>
    </ul>
    <h3>Methods &amp; notes</h3>
    <ul class="src-list">
      <li>GDP is <strong>nominal</strong> (current US dollars at market exchange rates), not purchasing-power parity. A weaker currency lowers the dollar figure even when the local economy grows — see Nigeria 2023–2024.</li>
      <li>Figures are rounded for display: GDP to the nearest billion, GDP per capita to the nearest dollar, population to 0.1 million, rates to one decimal place. Rankings use unrounded values.</li>
      <li>Life expectancy is 2023 because 2024 estimates were not yet published when this edition was built; every other indicator is 2024.</li>
      <li>“Best” on a ranking means highest, except inflation and unemployment, where lower is better.</li>
      <li>This edition covers twelve major economies. It is a reference snapshot, not investment advice; official releases revise figures over time.</li>
    </ul>
    <h3>About Meridian Statistics</h3>
    <p>Meridian Statistics is an independent reference site. It is not affiliated with the World Bank, the IMF, the United Nations or the ILO. Figures are reproduced from their public releases with attribution; the design, text and charts are original.</p>
  </section>`;
}
