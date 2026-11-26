// Meridian Statistics — SVG chart builders. Pure functions: data in, SVG string
// out. No libraries, no network, no canvas. All charts are drawn by hand so
// the page stays tiny and every label is real text in the DOM.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(max));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function shortNum(v) {
  if (v >= 1000) return (v / 1000).toFixed(v >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k';
  if (v >= 100) return String(Math.round(v));
  return String(v);
}

// Short axis label for one indicator: GDP in trillions, GDP per capita in
// thousands, everything else as-is, so a chart never reads "29k billion".
function scaleLabel(indicator, v) {
  const s = indicator.scale;
  if (!s) return shortNum(v);
  const scaled = v / s.div;
  const txt = scaled >= 100 ? String(Math.round(scaled)) : scaled.toFixed(1).replace(/\.0$/, '');
  return txt + s.suffix;
}

// Vertical bar chart: one bar per country for one indicator.
// countries: array of country objects; indicator: INDICATORS entry.
// highlightCode: the best value gets the amber bar.
export function verticalBars(countries, indicator, highlightCode) {
  const W = 720;
  const H = 300;
  const padL = 56;
  const padB = 44;
  const padT = 18;
  const values = countries.map((c) => c[indicator.id]);
  const max = niceMax(Math.max(...values) * 1.08);
  const plotW = W - padL - 16;
  const plotH = H - padT - padB;
  const slot = plotW / countries.length;
  const barW = Math.min(64, slot * 0.58);
  let bars = '';
  countries.forEach((c, i) => {
    const v = values[i];
    const h = (v / max) * plotH;
    const x = padL + slot * i + (slot - barW) / 2;
    const y = padT + plotH - h;
    const best = c.code === highlightCode;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${best ? '#e39a2d' : '#0e4f4a'}"/>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2b2a">${scaleLabel(indicator, v)}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(H - padB + 20).toFixed(1)}" text-anchor="middle" font-size="12" fill="#4a5a58">${esc(c.flag)}</text>`;
  });
  let grid = '';
  for (let g = 0; g <= 4; g += 1) {
    const gy = padT + (plotH * g) / 4;
    const gv = max * (1 - g / 4);
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - 16}" y2="${gy.toFixed(1)}" stroke="#e3dcc9" stroke-width="1"/>`;
    grid += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a857f">${scaleLabel(indicator, gv)}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of ${esc(indicator.label)}" style="width:100%;height:auto;display:block">${grid}${bars}<line x1="${padL}" y1="${padT + plotH}" x2="${W - 16}" y2="${padT + plotH}" stroke="#b9b09a" stroke-width="1"/></svg>`;
}

// Horizontal bar chart: ranked list, label + bar + value. Used on home and rankings.
export function horizontalBars(rows, valueLabel) {
  // rows: [{label, value, best}] in display order.
  const W = 720;
  const rowH = 34;
  const padL = 132;
  const H = rows.length * rowH + 14;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  const plotW = W - padL - 76;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (r.value / max) * plotW);
    out += `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" font-size="13" fill="#1c2b2a">${esc(r.label)}</text>`;
    out += `<rect x="${padL}" y="${y + 4}" width="${w.toFixed(1)}" height="18" rx="3" fill="${r.best ? '#e39a2d' : '#0e4f4a'}"/>`;
    out += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 17}" font-size="12" font-weight="700" fill="#1c2b2a">${esc(r.valueLabel || shortNum(r.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(valueLabel)}" style="width:100%;height:auto;display:block">${out}</svg>`;
}

// Line trend chart: GDP per capita 2019-2024 for one country, with dots + labels.
export function trendLine(values, years, label) {
  const W = 720;
  const H = 260;
  const padL = 56;
  const padB = 36;
  const padT = 26;
  const padR = 20;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.floor((min * 0.9) / 500) * 500;
  const hi = Math.ceil((max * 1.05) / 500) * 500;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xs = values.map((_, i) => padL + (plotW * i) / (values.length - 1));
  const ys = values.map((v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH);
  const points = values.map((_, i) => `${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
  const area = `${padL},${padT + plotH} ${points} ${xs[xs.length - 1].toFixed(1)},${padT + plotH}`;
  let grid = '';
  for (let g = 0; g <= 3; g += 1) {
    const gy = padT + (plotH * g) / 3;
    const gv = hi - ((hi - lo) * g) / 3;
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="#e3dcc9" stroke-width="1"/>`;
    grid += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a857f">$${shortNum(gv)}</text>`;
  }
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${xs[i].toFixed(1)}" cy="${ys[i].toFixed(1)}" r="4.5" fill="#fffdf7" stroke="#0e4f4a" stroke-width="2.5"/>`;
    dots += `<text x="${xs[i].toFixed(1)}" y="${(ys[i] - 12).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2b2a">$${shortNum(v)}</text>`;
    dots += `<text x="${xs[i].toFixed(1)}" y="${(H - padB + 20).toFixed(1)}" text-anchor="middle" font-size="12" fill="#4a5a58">${years[i]}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" style="width:100%;height:auto;display:block">${grid}<polygon points="${area}" fill="#0e4f4a" opacity="0.08"/><polyline points="${points}" fill="none" stroke="#0e4f4a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}
