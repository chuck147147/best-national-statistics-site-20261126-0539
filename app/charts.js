// Reusable inline-SVG chart builders. Each returns an SVG string; no libraries, no images.
// Colours match the site palette: teal for primary series, burnt amber for highlights,
// muted ink for the comparison series.

const TEAL = '#0f766e';
const AMBER = '#c77400';
const GREY = '#8a94a0';
const GRID = '#ddd5c6';
const INK = '#24313d';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Horizontal bar chart. items: [{ label, value, display }] in display order.
 * Bars are scaled to the largest value; the value label sits at the bar's end.
 */
export function hbarChart(items, { width = 660, rowH = 27, color = TEAL } = {}) {
  const labelW = 144;
  const valueW = 80;
  const barArea = width - labelW - valueW;
  const max = Math.max(...items.map((d) => d.value), 0) || 1;
  const height = items.length * rowH + 4;
  const rows = items
    .map((d, i) => {
      const y = i * rowH + 2;
      const w = Math.max(2, (d.value / max) * barArea);
      return `<text x="${labelW - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="svg-label">${esc(d.label)}</text>
<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="${rowH - 9}" fill="${color}"></rect>
<text x="${labelW + w + 7}" y="${y + rowH / 2 + 4}" class="svg-value">${esc(d.display)}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart">
${rows}
</svg>`;
}

/**
 * Population history: a filled line chart over fixed year points.
 * values: numbers, labels: the year for each point, format: value -> axis text.
 */
export function lineChart(values, labels, format, { width = 660, height = 240 } = {}) {
  const padL = 52;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  min -= span * 0.12;
  max += span * 0.12;
  const x = (i) => padL + (i / (values.length - 1)) * iw;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * ih;
  const ticks = [0, 0.5, 1].map((t) => min + (max - min) * t);
  const grid = ticks
    .map(
      (v) => `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${width - padR}" y2="${y(v).toFixed(1)}" stroke="${GRID}" stroke-width="1"></line>
<text x="${padL - 7}" y="${y(v).toFixed(1)}" dy="0.35em" text-anchor="end" class="svg-axis">${esc(format(v))}</text>`,
    )
    .join('\n');
  const pts = values.map((v, i) => [x(i), y(v)]);
  const line = pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
  const area =
    `M ${pts[0][0].toFixed(1)},${(padT + ih).toFixed(1)} ` +
    pts.map((p) => `L ${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') +
    ` L ${pts[pts.length - 1][0].toFixed(1)},${(padT + ih).toFixed(1)} Z`;
  const dots = pts
    .map(
      (p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="${TEAL}"></circle>
<text x="${p[0].toFixed(1)}" y="${height - 8}" text-anchor="middle" class="svg-axis">${esc(labels[i])}</text>
<text x="${p[0].toFixed(1)}" y="${(p[1] - 9).toFixed(1)}" text-anchor="middle" class="svg-value">${esc(format(values[i]))}</text>`,
    )
    .join('\n');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Population history chart">
<path d="${area}" fill="${TEAL}" opacity="0.13"></path>
${grid}
<polyline points="${line}" fill="none" stroke="${TEAL}" stroke-width="2.5"></polyline>
${dots}
</svg>`;
}

/**
 * Two-series comparison bars: rows of { label, a, b, aDisplay, bDisplay }.
 * Series A in teal, series B in grey; both scaled to the row's larger value.
 */
export function versusBars(rows, { width = 660, rowH = 44, aColor = TEAL, bColor = GREY } = {}) {
  const labelW = 118;
  const valueW = 86;
  const barArea = width - labelW - valueW;
  const height = rows.length * rowH + 4;
  const out = rows
    .map((r, i) => {
      const y = i * rowH + 2;
      const max = Math.max(r.a, r.b) || 1;
      const wa = Math.max(2, (r.a / max) * barArea);
      const wb = Math.max(2, (r.b / max) * barArea);
      const bh = (rowH - 12) / 2;
      return `<text x="${labelW - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="svg-label">${esc(r.label)}</text>
<rect x="${labelW}" y="${y + 2}" width="${wa.toFixed(1)}" height="${bh.toFixed(1)}" fill="${aColor}"></rect>
<text x="${labelW + wa + 7}" y="${y + 2 + bh / 2}" dy="0.35em" class="svg-value">${esc(r.aDisplay)}</text>
<rect x="${labelW}" y="${y + 4 + bh}" width="${wb.toFixed(1)}" height="${bh.toFixed(1)}" fill="${bColor}"></rect>
<text x="${labelW + wb + 7}" y="${y + 4 + bh * 1.5}" dy="0.35em" class="svg-value">${esc(r.bDisplay)}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Comparison chart">
${out}
</svg>`;
}

/**
 * Grouped bars for the Compare view. groups: [{ metric, unit, bars: [{ label, value, display }] }].
 * Each metric group is scaled to its own maximum (the scale is printed under the metric name),
 * bars coloured per country by position: teal, amber, ink.
 */
export function groupedBars(groups, { width = 660 } = {}) {
  const colors = [TEAL, AMBER, INK];
  const labelW = 118;
  const valueW = 86;
  const barArea = width - labelW - valueW;
  const rowH = 22;
  let y = 0;
  const parts = [];
  for (const g of groups) {
    const max = Math.max(...g.bars.map((b) => b.value)) || 1;
    parts.push(
      `<text x="0" y="${y + 13}" class="svg-group">${esc(g.metric)} <tspan class="svg-axis">(scale: 0–${esc(g.maxDisplay)})</tspan></text>`,
    );
    y += 20;
    g.bars.forEach((b, i) => {
      const w = Math.max(2, (b.value / max) * barArea);
      parts.push(`<text x="${labelW - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="svg-label">${esc(b.label)}</text>
<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="${rowH - 8}" fill="${colors[i % colors.length]}"></rect>
<text x="${labelW + w + 7}" y="${y + rowH / 2 + 4}" class="svg-value">${esc(b.display)}</text>`);
      y += rowH;
    });
    y += 12;
  }
  return `<svg viewBox="0 0 ${width} ${y}" class="chart" role="img" aria-label="Grouped comparison chart">
${parts.join('\n')}
</svg>`;
}
