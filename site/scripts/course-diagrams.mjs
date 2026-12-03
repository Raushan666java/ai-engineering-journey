#!/usr/bin/env node
/**
 * Course diagrams for the ai-engineering-journey corpus.
 *
 * One editorial diagram per course, rendered to
 *   docs/courses/<course>/visual/<slug>.svg   (what the app and the site show)
 *   docs/courses/<course>/visual/<slug>.html  (the standalone, self-contained page)
 *   docs/courses/<course>/visual-notes.md     (the revision page that embeds it)
 *
 * The layout engine is deliberately small and strict, because the diagram-design
 * skill's checks are strict: every coordinate is on the 4px grid, every connector
 * is horizontal or vertical, every arrow label sits on an opaque mask, and the
 * SVG carries the accessible title/desc contract.
 *
 * Skin: the palette already shipped across the 34 placement-module diagrams
 * (paper #ffffff, ink #1a1b23, muted #4f5d75, accent #2e8555). Typography is
 * Instrument Serif for the page title, Geist/system sans for names, Geist Mono
 * for sublabels and eyebrows.
 *
 * Usage:
 *   node scripts/course-diagrams.mjs                 # every spec
 *   node scripts/course-diagrams.mjs --only=java     # one course
 *   node scripts/course-diagrams.mjs --list          # names only
 */

import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE = resolve(HERE, '..');
const ROOT = resolve(SITE, '..');
const COURSES = join(ROOT, 'docs', 'courses');

/* ------------------------------------------------------------------ skin -- */

const C = {
  paper: '#ffffff',
  paper2: '#f5f6f8',
  ink: '#1a1b23',
  muted: '#4f5d75',
  soft: '#7a8399',
  rule: 'rgba(26,27,35,0.12)',
  ruleSoft: 'rgba(26,27,35,0.08)',
  accent: '#2e8555',
  accentTint: 'rgba(46,133,85,0.08)',
  link: '#2e5aa8',
};

const SANS = "'Geist', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

const W = 1000;
const H = 600;
const GRID = 4;

const snap = (n) => Math.round(n / GRID) * GRID;
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Width budget from the style guide: 0.60em sans, 0.62em mono, per character. */
const textW = (text, size, mono = false) => String(text).length * size * (mono ? 0.62 : 0.6);

/* ------------------------------------------------------------- primitives -- */

function defs(slug) {
  return `      <defs>
        <marker id="${slug}-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="${C.muted}"/></marker>
        <marker id="${slug}-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="${C.accent}"/></marker>
        <marker id="${slug}-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="${C.link}"/></marker>
      </defs>`;
}

const TREATMENT = {
  focal: { fill: C.accentTint, stroke: C.accent, dash: '' },
  backend: { fill: '#ffffff', stroke: C.ink, dash: '' },
  store: { fill: 'rgba(26,27,35,0.05)', stroke: C.muted, dash: '' },
  external: { fill: 'rgba(26,27,35,0.03)', stroke: 'rgba(26,27,35,0.30)', dash: '' },
  input: { fill: 'rgba(79,93,117,0.10)', stroke: C.soft, dash: '' },
  optional: { fill: 'rgba(26,27,35,0.02)', stroke: 'rgba(26,27,35,0.20)', dash: ' stroke-dasharray="4,3"' },
  security: { fill: 'rgba(46,133,85,0.05)', stroke: 'rgba(46,133,85,0.50)', dash: ' stroke-dasharray="4,4"' },
};

function box(n, opts = {}) {
  const t = TREATMENT[n.kind || 'backend'];
  const out = [];
  const rx = opts.rx ?? 6;
  out.push(
    `      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${t.fill}" stroke="${t.stroke}" stroke-width="${n.kind === 'focal' ? 1.2 : 1}"${t.dash}/>`,
  );
  const cx = n.x + 16;
  const centerY = n.y + n.h / 2;
  if (n.tag) {
    out.push(
      `      <text x="${cx}" y="${n.y + 20}" fill="${n.kind === 'focal' ? C.accent : C.muted}" font-size="7" font-weight="600" font-family="${MONO}" letter-spacing="0.16em">${esc(n.tag)}</text>`,
    );
  }
  const nameY = n.tag ? centerY + 4 : centerY + 2;
  out.push(
    `      <text x="${cx}" y="${nameY}" fill="${C.ink}" font-size="${opts.nameSize ?? 14}" font-weight="600" font-family="${SANS}">${esc(n.name)}</text>`,
  );
  if (n.sub) {
    out.push(
      `      <text x="${cx}" y="${nameY + 18}" fill="${n.kind === 'focal' ? C.accent : C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.04em">${esc(n.sub)}</text>`,
    );
  }
  return out.join('\n');
}

/** Horizontal or vertical straight connector. Both ends must share an axis. */
function straight(x1, y1, x2, y2, kind = 'default') {
  const marker = kind === 'accent' ? 'arrow-accent' : kind === 'link' ? 'arrow-link' : 'arrow';
  const stroke = kind === 'accent' ? C.accent : kind === 'link' ? C.link : C.muted;
  const dash = kind === 'dashed' ? ' stroke-dasharray="5,4"' : '';
  return `      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1"${dash} marker-end="url(#SLUG-${marker})"/>`;
}

/** Orthogonal elbow with rounded corners, r=8. */
function elbow(points, kind = 'default', r = 8) {
  const marker = kind === 'accent' ? 'arrow-accent' : kind === 'link' ? 'arrow-link' : 'arrow';
  const stroke = kind === 'accent' ? C.accent : kind === 'link' ? C.link : C.muted;
  const dash = kind === 'dashed' ? ' stroke-dasharray="5,4"' : '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    if (i === points.length - 1) {
      d += ` L ${cx} ${cy}`;
      break;
    }
    const [nx, ny] = points[i + 1];
    const inX = Math.sign(cx - px);
    const inY = Math.sign(cy - py);
    const outX = Math.sign(nx - cx);
    const outY = Math.sign(ny - cy);
    const rr = Math.min(r, Math.abs(cx - px) / 2, Math.abs(cy - py) / 2);
    if (inX !== 0) {
      d += ` L ${cx - inX * rr} ${cy} Q ${cx} ${cy} ${cx} ${cy + outY * rr}`;
    } else {
      d += ` L ${cx} ${cy - inY * rr} Q ${cx} ${cy} ${cx + outX * rr} ${cy}`;
    }
  }
  return `      <path d="${d}" fill="none" stroke="${stroke}" stroke-width="1"${dash} marker-end="url(#SLUG-${marker})"/>`;
}

/** Arrow label: opaque plate, 6-10px clear of its stroke. */
function label(x, y, text, tone = 'muted') {
  const w = snap(textW(text, 8, true) + 16);
  const h = 12;
  const fill = tone === 'accent' ? C.accent : C.muted;
  return [
    `      <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${C.paper}"/>`,
    `      <text x="${x}" y="${y + 3}" fill="${fill}" font-size="8" font-family="${MONO}" text-anchor="middle" letter-spacing="0.06em">${esc(text)}</text>`,
  ].join('\n');
}

function eyebrow(x, y, text) {
  return `      <text x="${x}" y="${y}" fill="${C.soft}" font-size="8" font-family="${MONO}" letter-spacing="0.18em">${esc(text)}</text>`;
}

function zone(x, y, w, h, text) {
  return [
    `      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.paper2}"/>`,
    `      <text x="${x + 16}" y="${y + 20}" fill="${C.soft}" font-size="7" font-weight="600" font-family="${MONO}" letter-spacing="0.18em">${esc(text)}</text>`,
  ].join('\n');
}

function legend(items) {
  const y = 552;
  const out = [`      <line x1="80" y1="${y - 24}" x2="${W - 80}" y2="${y - 24}" stroke="${C.ruleSoft}" stroke-width="1"/>`];
  out.push(`      <text x="80" y="${y + 4}" fill="${C.soft}" font-size="8" font-family="${MONO}" letter-spacing="0.14em">LEGEND</text>`);
  let x = 156;
  for (const it of items) {
    const t = TREATMENT[it.kind || 'backend'];
    out.push(`      <rect x="${x}" y="${y - 6}" width="16" height="12" rx="2" fill="${t.fill}" stroke="${t.stroke}" stroke-width="1"${t.dash}/>`);
    out.push(`      <text x="${x + 24}" y="${y + 3}" fill="${C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.06em">${esc(it.text)}</text>`);
    x = snap(x + 24 + textW(it.text, 8, true) + 32);
  }
  return out.join('\n');
}

/* ----------------------------------------------------------------- layouts -- */

/** Stacked bands: one idea per layer, no connectors needed. */
function layoutStack(spec) {
  const left = 120;
  const width = 840;
  const top = 72;
  const bandH = Math.min(64, Math.floor(400 / spec.bands.length));
  const out = [];
  spec.bands.forEach((b, i) => {
    const y = top + i * bandH;
    const focal = b.kind === 'focal';
    out.push(
      `      <rect x="${left}" y="${y}" width="${width}" height="${bandH}" fill="${focal ? C.accentTint : i % 2 === 0 ? C.paper2 : C.paper}"/>`,
    );
    if (focal) {
      out.push(`      <rect x="${left}" y="${y}" width="${width}" height="${bandH}" fill="none" stroke="${C.accent}" stroke-width="1"/>`);
    }
    out.push(`      <line x1="${left}" y1="${y}" x2="${left + width}" y2="${y}" stroke="${C.rule}" stroke-width="1"/>`);
    out.push(
      `      <text x="${left + 20}" y="${y + bandH / 2 + 4}" fill="${focal ? C.accent : C.soft}" font-size="8" font-weight="600" font-family="${MONO}" letter-spacing="0.14em">${esc(b.tag)}</text>`,
    );
    out.push(
      `      <text x="${left + 84}" y="${y + bandH / 2 + 5}" fill="${C.ink}" font-size="16" font-weight="600" font-family="${SANS}">${esc(b.name)}</text>`,
    );
    out.push(
      `      <text x="${left + width - 20}" y="${y + bandH / 2 + 4}" fill="${focal ? C.accent : C.muted}" font-size="8" font-family="${MONO}" text-anchor="end" letter-spacing="0.08em">${esc(b.sub)}</text>`,
    );
  });
  out.push(`      <line x1="${left}" y1="${top + spec.bands.length * bandH}" x2="${left + width}" y2="${top + spec.bands.length * bandH}" stroke="${C.rule}" stroke-width="1"/>`);
  return out.join('\n');
}

/** Horizontal chain, optionally wrapped into two rows. */
function layoutFlow(spec) {
  const out = [];
  const perRow = spec.perRow ?? spec.nodes.length;
  const rows = Math.ceil(spec.nodes.length / perRow);
  const gap = spec.gap ?? 48;
  const rowGap = spec.rowGap ?? 120;
  const top = spec.top ?? 140;
  const nodes = spec.nodes.map((n) => {
    // The box has to hold the name (14px sans) and the sublabel (9px mono budget)
    // with 16px of padding either side, or self_check.py fails the label.
    const w = Math.max(
      spec.minW ?? 150,
      snap(textW(n.name, 14) + 40),
      snap(textW(n.sub ?? '', 9, true) + 40),
    );
    return { ...n, w, h: spec.nodeH ?? 80 };
  });
  // Lay out each row centred.
  const laid = [];
  for (let r = 0; r < rows; r += 1) {
    const slice = nodes.slice(r * perRow, (r + 1) * perRow);
    const total = slice.reduce((s, n) => s + n.w, 0) + gap * (slice.length - 1);
    let x = snap((W - total) / 2);
    const y = top + r * rowGap;
    slice.forEach((n) => {
      laid.push({ ...n, x, y });
      x += n.w + gap;
    });
  }
  // Arrows first.
  for (let i = 0; i < laid.length - 1; i += 1) {
    const a = laid[i];
    const b = laid[i + 1];
    const sameRow = a.y === b.y;
    if (sameRow) {
      const y = a.y + a.h / 2;
      const room = b.x - (a.x + a.w);
      const text = spec.edgeLabels?.[i];
      out.push(straight(a.x + a.w, y, b.x - 6, y, spec.edgeKind ?? 'default'));
      // A label wider than its gap would sit on the next node, so drop it.
      if (text && snap(textW(text, 8, true) + 16) <= room - 12) {
        out.push(label((a.x + a.w + b.x) / 2, y - 16, text));
      }
    } else {
      // Wrap below the finished row: down, across the empty band between rows,
      // then down into the top edge of the first node of the next row. Routing
      // through the row itself would put the line behind every node in it.
      const ax = a.x + a.w / 2;
      const bx = b.x + b.w / 2;
      const midY = snap(a.y + a.h + (b.y - (a.y + a.h)) / 2);
      out.push(elbow([[ax, a.y + a.h], [ax, midY], [bx, midY], [bx, b.y - 6]], spec.edgeKind ?? 'default'));
    }
  }
  laid.forEach((n) => out.push(box(n)));
  return out.join('\n');
}

/** A connector with no arrowhead, for a trunk that many branches share. */
function plain(x1, y1, x2, y2) {
  return `      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.muted}" stroke-width="1"/>`;
}

/** Root on the left, branches on the right, one shared trunk, orthogonal branches. */
function layoutTree(spec) {
  const out = [];
  const root = { ...spec.root, x: 80, w: 220, h: 72 };
  root.y = snap(H / 2 - root.h / 2 - 40);
  const kids = spec.children.map((k, i) => ({
    ...k,
    x: 520,
    w: 360,
    h: 64,
    y: snap(96 + i * (64 + 16)),
  }));
  const trunkX = root.x + root.w + 48;
  const midY = root.y + root.h / 2;
  const firstY = kids[0].y + kids[0].h / 2;
  const lastY = kids[kids.length - 1].y + kids[kids.length - 1].h / 2;
  // One trunk, then one branch per child. A fan of per-route spines put the
  // vertical of an earlier route exactly on the horizontal of a later one,
  // which reads as a junction that is not there.
  out.push(plain(root.x + root.w, midY, trunkX, midY));
  out.push(plain(trunkX, firstY, trunkX, lastY));
  const focal = Math.max(0, kids.findIndex((k) => k.kind === 'focal'));
  kids.forEach((k, i) => {
    const y = k.y + k.h / 2;
    out.push(straight(trunkX, y, k.x - 6, y, i === focal ? 'accent' : 'default'));
  });
  out.push(box(root, { nameSize: 15 }));
  kids.forEach((k) => out.push(box(k)));
  return out.join('\n');
}

/** Gantt: phases as bars over a shared week axis. */
function layoutGantt(spec) {
  const out = [];
  const left = 260;
  const width = 640;
  const weeks = spec.weeks;
  const top = 120;
  const rowH = 44;
  const px = (w) => left + (w / weeks) * width;
  // Axis.
  for (let w = 0; w <= weeks; w += 4) {
    const x = px(w);
    out.push(`      <line x1="${x}" y1="${top - 12}" x2="${x}" y2="${top + spec.bars.length * rowH + 8}" stroke="${C.ruleSoft}" stroke-width="1"/>`);
    out.push(`      <text x="${x}" y="${top - 20}" fill="${C.soft}" font-size="8" font-family="${MONO}" text-anchor="middle">W${w}</text>`);
  }
  spec.bars.forEach((b, i) => {
    const y = top + i * rowH;
    const x1 = px(b.from - 1);
    const x2 = px(b.to);
    const barW = x2 - x1;
    out.push(
      `      <text x="${left - 20}" y="${y + 20}" fill="${C.ink}" font-size="12" font-weight="600" font-family="${SANS}" text-anchor="end">${esc(b.name)}</text>`,
    );
    out.push(
      `      <text x="${left - 20}" y="${y + 34}" fill="${C.soft}" font-size="8" font-family="${MONO}" text-anchor="end" letter-spacing="0.06em">${esc(b.sub)}</text>`,
    );
    out.push(
      `      <rect x="${x1}" y="${y + 8}" width="${barW}" height="20" rx="4" fill="${b.kind === 'focal' ? C.accentTint : 'rgba(26,27,35,0.05)'}" stroke="${b.kind === 'focal' ? C.accent : C.muted}" stroke-width="1"/>`,
    );
    const inner = b.label ?? `${b.from}-${b.to}`;
    out.push(
      `      <text x="${x1 + 10}" y="${y + 22}" fill="${b.kind === 'focal' ? C.accent : C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.06em">${esc(inner)}</text>`,
    );
  });
  out.push(`      <line x1="${left}" y1="${top + spec.bars.length * rowH + 8}" x2="${left + width}" y2="${top + spec.bars.length * rowH + 8}" stroke="${C.rule}" stroke-width="1"/>`);
  return out.join('\n');
}

/** Cards in a grid, numbered or not, one focal. */
function layoutGrid(spec) {
  const out = [];
  const cols = spec.cols ?? 3;
  const cardW = spec.cardW ?? 240;
  const cardH = spec.cardH ?? 128;
  const gapX = 32;
  const gapY = 28;
  const rows = Math.ceil(spec.cards.length / cols);
  const totalW = cols * cardW + (cols - 1) * gapX;
  const startX = snap((W - totalW) / 2);
  const startY = spec.top ?? 128;
  spec.cards.forEach((c, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    const focal = c.kind === 'focal';
    out.push(
      `      <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="6" fill="${focal ? C.accentTint : C.paper}" stroke="${focal ? C.accent : C.rule}" stroke-width="${focal ? 1.2 : 1}"/>`,
    );
    out.push(
      `      <text x="${x + 16}" y="${y + 24}" fill="${focal ? C.accent : C.soft}" font-size="7" font-weight="600" font-family="${MONO}" letter-spacing="0.16em">${esc(c.tag ?? String(i + 1).padStart(2, '0'))}</text>`,
    );
    out.push(
      `      <text x="${x + 16}" y="${y + 48}" fill="${C.ink}" font-size="14" font-weight="600" font-family="${SANS}">${esc(c.name)}</text>`,
    );
    const words = c.sub.split(' ');
    let line = '';
    let ly = y + 68;
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (textW(next, 8, true) > cardW - 32) {
        out.push(`      <text x="${x + 16}" y="${ly}" fill="${C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.04em">${esc(line)}</text>`);
        line = word;
        ly += 12;
      } else {
        line = next;
      }
    }
    if (line) out.push(`      <text x="${x + 16}" y="${ly}" fill="${C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.04em">${esc(line)}</text>`);
  });
  if (spec.caption) {
    const y = startY + rows * (cardH + gapY) + 8;
    out.push(`      <text x="${startX}" y="${y}" fill="${C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.06em">${esc(spec.caption)}</text>`);
  }
  return out.join('\n');
}

/** Horizontal chain plus an orthogonal return path, so the chain reads as a loop. */
function layoutCycle(spec) {
  const out = [];
  const gap = spec.gap ?? 44;
  const top = spec.top ?? 160;
  const nodes = spec.nodes.map((n) => ({
    ...n,
    w: Math.max(
      spec.minW ?? 150,
      snap(textW(n.name, 14) + 40),
      snap(textW(n.sub ?? '', 9, true) + 40),
    ),
    h: spec.nodeH ?? 96,
  }));
  const total = nodes.reduce((s, n) => s + n.w, 0) + gap * (nodes.length - 1);
  let x = snap((W - total) / 2);
  const laid = nodes.map((n) => {
    const placed = { ...n, x, y: top };
    x += n.w + gap;
    return placed;
  });
  for (let i = 0; i < laid.length - 1; i += 1) {
    const a = laid[i];
    const b = laid[i + 1];
    const y = a.y + a.h / 2;
    out.push(straight(a.x + a.w, y, b.x - 6, y, 'default'));
  }
  // The return leg: down from the last node, across below the row, back up into
  // the first. Every segment is horizontal or vertical, and the band is empty.
  const first = laid[0];
  const last = laid[laid.length - 1];
  const bottom = top + first.h + 44;
  out.push(
    elbow(
      [
        [last.x + last.w / 2, last.y + last.h],
        [last.x + last.w / 2, bottom],
        [first.x + first.w / 2, bottom],
        [first.x + first.w / 2, first.y + first.h + 6],
      ],
      'dashed',
    ),
  );
  out.push(label((first.x + first.w / 2 + last.x + last.w / 2) / 2, bottom - 14, spec.returnLabel ?? 'REPEAT'));
  laid.forEach((n) => out.push(box(n)));
  return out.join('\n');
}

const LAYOUTS = { stack: layoutStack, flow: layoutFlow, cycle: layoutCycle, tree: layoutTree, gantt: layoutGantt, grid: layoutGrid };
/* ------------------------------------------------------------------ render -- */

function render(spec) {
  const body = LAYOUTS[spec.kind](spec);
  const legendItems = spec.legend ?? [];
  const legendSvg = legendItems.length ? legend(legendItems) : '';
  const caption = spec.caption && spec.kind !== 'grid'
    ? `      <text x="80" y="${H - 64}" fill="${C.muted}" font-size="8" font-family="${MONO}" letter-spacing="0.06em">${esc(spec.caption)}</text>`
    : '';

  const svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${spec.slug}-title ${spec.slug}-desc">
      <title id="${spec.slug}-title">${esc(spec.title)}</title>
      <desc id="${spec.slug}-desc">${esc(spec.desc)}</desc>
${defs(spec.slug)}

      <rect width="${W}" height="${H}" fill="${C.paper}"/>

${body}
${caption}
${legendSvg}
    </svg>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(spec.title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --color-paper:   ${C.paper};
      --color-ink:     ${C.ink};
      --color-muted:   ${C.muted};
      --color-accent:  ${C.accent};
      --font-sans:     ${SANS};
      --font-serif:    'Instrument Serif', serif;
      --font-mono:     ${MONO};
    }
    body {
      font-family: var(--font-sans);
      background: var(--color-paper);
      color: var(--color-ink);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 2rem;
    }
    .frame { max-width: ${W}px; width: 100%; }
    .diagram-container { width: 100%; overflow-x: auto; }
    .eyebrow {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 0.5rem;
    }
    h1 {
      font-family: var(--font-serif);
      font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem);
      font-weight: 400;
      letter-spacing: -0.02em;
      line-height: 1.15;
      color: var(--color-ink);
      margin-bottom: 1.5rem;
    }
    svg { width: 100%; min-width: ${W}px; display: block; }
    @media print {
      .diagram-container { overflow-x: visible; }
      svg { min-width: 0; }
    }
  </style>
</head>
<body>
  <div class="frame">
    <p class="eyebrow">${esc(spec.eyebrow)}</p>
    <h1>${esc(spec.title)}</h1>
    <div class="diagram-container">
${svg.split('\n').map((l) => (l ? `      ${l}` : l)).join('\n')}
    </div>
  </div>
</body>
</html>
`;
  return { svg: svg.replaceAll('SLUG', spec.slug), html: html.replaceAll('SLUG', spec.slug) };
}

/* ------------------------------------------------------------------ notes -- */

const COURSE_NAMES = {
  'ai-engineering-placement': 'AI Engineering Placement',
  'ai-agent-engineer': 'AI Agent Engineer',
  'ai-powered-learning': 'AI-Powered Learning',
  'algorithms': 'Algorithms',
  'applied-ai': 'Applied AI',
  'artificial-intelligence': 'Artificial Intelligence',
  'bhagavad-gita': 'Bhagavad Gita',
  'big-data': 'Big Data',
  'bsnl-set-2027': 'BSNL SET (Telecom) 2027',
  'banking-financial-awareness': 'Banking and Financial Awareness',
  'banking-technology': 'Banking Technology',
  'c-programming': 'C Programming',
  'cloud-computing': 'Cloud Computing',
  'coding-problems': 'Coding Problems',
  'compiler-design': 'Compiler Design',
  'computer-architecture': 'Computer Architecture',
  'computer-networks': 'Computer Networks',
  'cyber-security': 'Cyber Security',
  'data-structures': 'Data Structures',
  'data-analysis-interpretation': 'Data Analysis and Interpretation',
  'database-management-systems': 'Database Management Systems',
  'devops': 'DevOps',
  'digital-marketing': 'Digital Marketing',
  'digital-logic': 'Digital Logic',
  'discrete-mathematics': 'Discrete Mathematics',
  'engineering-mathematics': 'Engineering Mathematics',
  'english-language': 'English Language',
  'gate-cs-preparation': 'GATE CS Preparation',
  'geeta-darshan': 'Geeta Darshan',
  'general-aptitude': 'General Aptitude',
  'general-awareness': 'General Awareness',
  'government-exams': 'Government IT Officer Exams',
  'government-pyqs': 'Government Exam Previous Papers',
  'hindi-language': 'Hindi Language',
  'information-security': 'Information Security',
  'interview-preparation': 'Interview Preparation',
  'java': 'Java',
  'job-preparation': 'Job Preparation',
  'laravel': 'Laravel',
  'learning-course': 'Learning with AI',
  'learning-how-to-learn': 'Learning How to Learn',
  'learning-how-to-learn-practical': 'Learning How to Learn (Practical)',
  'loop-engineering': 'Loop Engineering',
  'machine-learning': 'Machine Learning',
  'marketing-aptitude': 'Marketing Aptitude',
  'modern-ai-engineering': 'Modern AI Engineering',
  'mock-tests': 'Mock Tests',
  'network-cloud-ai-2027': 'Network, Cloud and AI Infrastructure 2027',
  'oop-cpp': 'Object-Oriented Programming in C++',
  'operating-systems': 'Operating Systems',
  'placement-preparation': 'Placement Preparation',
  'professional-knowledge': 'Professional Knowledge',
  'python-programming': 'Python Programming',
  'quantitative-aptitude': 'Quantitative Aptitude',
  'reasoning-ability': 'Reasoning Ability',
  'software-engineering': 'Software Engineering',
  'speed-drills': 'Speed Drills',
  'system-design': 'System Design',
  'theory-of-computation': 'Theory of Computation',
  'vigyan-bhairav-tantra': 'Vigyan Bhairav Tantra',
  'web-development': 'Web Development',
  'blockchain': 'Blockchain',
};

const pageTitle = (spec) => COURSE_NAMES[spec.course] ?? spec.title;

function notesPage(spec) {
  const name = pageTitle(spec);
  return `---
description: "Visual notes - ${name}. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - ${name}

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![${spec.alt}](/img/visual/${spec.slug}.svg)

## What the diagram shows

${spec.notes}

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.
`;
}

/** The deploy tree carries its own generated frontmatter on top of the same body. */
function siteNotesPage(spec) {
  const name = pageTitle(spec);
  const description = `Visual notes - ${name}. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.`;
  return `---
id: visual-notes
slug: /${spec.course}/visual-notes
title: "Visual Notes - ${name}"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "${description.replace(/"/g, '\\"')}"
---

# Visual Notes - ${name}

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![${spec.alt}](/img/visual/${spec.slug}.svg)

## What the diagram shows

${spec.notes}

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.
`;
}

/* ------------------------------------------------------------------ specs -- */

const SPECS = [
  {
    course: 'bsnl-set-2027',
    slug: 'bsnl-set-2027-exam-map',
    title: 'BSNL SET (Telecom) - the paper in one map',
    eyebrow: 'Exam map',
    alt: 'Map of the SET paper: five topic domains feeding one three-hour paper',
    desc: 'One paper with five topic domains - networks and IP, telecom systems, signals and wireless, IoT and software, management and aptitude - each covering two to four chapters of the course.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'SET (Telecom) paper', sub: '3 hours, negative marking, one score', tag: 'TARGET', kind: 'focal' },
      { name: 'Networks and IP', sub: 'ch01-ch03: addressing, routing, MPLS', tag: 'DOMAIN 1' },
      { name: 'Telecom systems', sub: 'ch06-ch09: PSTN, IMS, optical, FTTH', tag: 'DOMAIN 2' },
      { name: 'Signals and wireless', sub: 'ch10-ch14: modulation, cellular, antennas', tag: 'DOMAIN 3' },
      { name: 'IoT, SDN and AI', sub: 'ch04-ch05: M2M, slicing, blockchain', tag: 'DOMAIN 4' },
      { name: 'Management and aptitude', sub: 'ch15-ch16: the cheapest marks on the paper', tag: 'DOMAIN 5' },
    ],
    caption: 'Five domains feed one score. The paper is focal because every chapter is judged by it.',
    legend: [
      { kind: 'focal', text: 'THE ONE TARGET' },
      { kind: 'backend', text: 'TOPIC DOMAIN' },
    ],
    notes: 'The paper is not sixteen equal chapters. It is five domains, and each domain answers a different kind of question: networks and IP carry the numericals, telecom systems carry the diagram-and-explain questions, signals and wireless carry the formula questions, IoT and software carry the modern-terms questions, and management plus aptitude carry marks that need no telecom knowledge at all. The focal node is the paper itself, because every chapter is judged by one test only - can you answer a question from it in three hours under negative marking.',
  },
  {
    course: 'network-cloud-ai-2027',
    slug: 'network-cloud-ai-2027-phases',
    title: 'Twenty-four weeks, six phases',
    eyebrow: 'Plan',
    alt: 'Gantt chart of six phases across twenty-four weeks',
    desc: 'Six phases over twenty-four weeks: Linux and networking, CCNA core, Linux operations and Python, AWS and Docker, CI/CD and Kubernetes, then AI infrastructure and portfolio.',
    kind: 'gantt',
    weeks: 24,
    bars: [
      { name: 'Linux + networking', sub: 'weeks 1-4', from: 1, to: 4, label: '4 weeks' },
      { name: 'CCNA core', sub: 'weeks 5-8', from: 5, to: 8, label: '4 weeks' },
      { name: 'Linux ops + Python', sub: 'weeks 9-12', from: 9, to: 12, label: '4 weeks' },
      { name: 'AWS + Docker', sub: 'weeks 13-16', from: 13, to: 16, label: '4 weeks' },
      { name: 'CI/CD + Terraform + K8s', sub: 'weeks 17-20', from: 17, to: 20, label: '4 weeks' },
      { name: 'AI infra + portfolio', sub: 'weeks 21-24', from: 21, to: 24, label: '4 weeks', kind: 'focal' },
    ],
    legend: [
      { kind: 'backend', text: 'PHASE' },
      { kind: 'focal', text: 'PHASE THAT LANDS THE JOB' },
    ],
    notes: 'Six phases of four weeks each, and the order is the whole plan. Linux and networking come first because every later tool assumes them; CCNA comes second because it is the vocabulary the rest of the plan is written in; Linux operations and Python come third so you can automate what you just learned; AWS and Docker come fourth because that is where the infrastructure actually lives; CI/CD, Terraform and Kubernetes come fifth because that is what a job interview calls "production"; AI infrastructure and the portfolio come last because they are the differentiator, not the foundation.',
  },
  {
    course: 'interview-preparation',
    slug: 'interview-preparation-rounds',
    title: 'The interview funnel',
    eyebrow: 'Process',
    alt: 'Five interview rounds in sequence, from aptitude screen to HR',
    desc: 'Five rounds in order: aptitude screen, coding, core computer science, system design, and HR and behavioural, with the core round marked as the one that filters most candidates.',
    kind: 'flow',
    perRow: 5,
    minW: 148,
    nodeH: 96,
    nodes: [
      { name: 'Aptitude', sub: 'screen - speed', kind: 'input', tag: 'ROUND 1' },
      { name: 'Coding', sub: 'one or two problems', kind: 'backend', tag: 'ROUND 2' },
      { name: 'Core CS', sub: 'OS, DBMS, networks', kind: 'focal', tag: 'ROUND 3' },
      { name: 'System design', sub: 'senior and above', kind: 'backend', tag: 'ROUND 4' },
      { name: 'HR round', sub: 'fit and salary', kind: 'external', tag: 'ROUND 5' },
    ],
    edgeLabels: ['SHORTLIST', 'SHORTLIST', 'SHORTLIST', 'OFFER'],
    legend: [
      { kind: 'focal', text: 'THE ROUND THAT FILTERS MOST' },
      { kind: 'backend', text: 'TECHNICAL ROUND' },
      { kind: 'input', text: 'SCREENING ROUND' },
      { kind: 'external', text: 'HUMAN ROUND' },
    ],
    notes: 'Each round removes people for a different reason. Aptitude removes people who are slow, coding removes people who cannot finish, core computer science removes people who memorised without understanding, system design removes people who cannot reason about scale, and the HR round removes people who cannot explain their own choices. The focal node is core CS because it is the round most candidates lose after clearing the two before it.',
  },
  {
    course: 'job-preparation',
    slug: 'job-preparation-pipeline',
    title: 'From resume to offer',
    eyebrow: 'Steps',
    alt: 'Six numbered steps from resume to offer tracker',
    desc: 'Six steps: resume and cover letter, search strategy, aptitude tests, group discussion and case study, offer negotiation, and a government notification tracker.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Resume + cover', sub: 'one page, one claim per bullet, no adjectives', tag: 'STEP 01', kind: 'focal' },
      { name: 'Search strategy', sub: 'portals, referrals, and a weekly quota', tag: 'STEP 02' },
      { name: 'Aptitude tests', sub: 'quant, logical, verbal under a timer', tag: 'STEP 03' },
      { name: 'GD + case study', sub: 'speak twice, add one fact, never repeat', tag: 'STEP 04' },
      { name: 'Offer negotiation', sub: 'know the band before you name a number', tag: 'STEP 05' },
      { name: 'Notification tracker', sub: 'every government window in one sheet', tag: 'STEP 06' },
    ],
    caption: 'The resume is focal: every later step is judged against what it claims.',
    legend: [
      { kind: 'focal', text: 'START HERE' },
      { kind: 'backend', text: 'STEP' },
    ],
    notes: 'The six steps are sequential in practice, not in theory. A weak resume makes the search strategy useless because referrals stall, and a stalled search makes the aptitude score irrelevant because nobody asks for it. The resume is focal because it is the only artefact that every later step reads: the recruiter reads it, the interviewer reads it, and the salary conversation starts from the number on it.',
  },
  {
    course: 'placement-preparation',
    slug: 'placement-preparation-areas',
    title: 'Six areas, one season',
    eyebrow: 'Coverage',
    alt: 'Six preparation areas arranged as cards, with placement season as the focal area',
    desc: 'Six preparation areas: resume and aptitude, DSA problem bank, SQL problem bank, company-specific papers, season strategy, and HR and group discussion.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Resume + aptitude', sub: 'the gate before any technical round', tag: 'AREA 01' },
      { name: 'DSA problem bank', sub: 'patterns first, then volume', tag: 'AREA 02' },
      { name: 'SQL problem bank', sub: 'joins, windows, and the query you blank on', tag: 'AREA 03' },
      { name: 'Company papers', sub: 'same company, three years, one sitting', tag: 'AREA 04' },
      { name: 'Season strategy', sub: 'order of applications, not number', tag: 'AREA 05', kind: 'focal' },
      { name: 'HR + group discussion', sub: 'the round that decides between equals', tag: 'AREA 06' },
    ],
    caption: 'Season strategy is focal: it decides which areas you spend the last month on.',
    legend: [
      { kind: 'focal', text: 'SEQUENCING DECISION' },
      { kind: 'backend', text: 'PREPARATION AREA' },
    ],
    notes: 'The six areas are not six equal piles. Resume and aptitude decide whether you reach a technical round at all, DSA and SQL decide whether you survive it, company papers decide whether you sound like you have done the homework, and HR plus group discussion decide the tie. Season strategy is focal because with a fixed number of days, choosing the order is worth more than adding a seventh area.',
  },
  {
    course: 'system-design',
    slug: 'system-design-request-path',
    title: 'One request, end to end',
    eyebrow: 'Architecture',
    alt: 'A request path from client through CDN, load balancer and API to cache and database',
    desc: 'A request path: client to CDN to load balancer to API service, which reads a cache before falling through to the database.',
    kind: 'flow',
    perRow: 4,
    gap: 64,
    minW: 168,
    nodeH: 92,
    top: 132,
    rowGap: 148,
    nodes: [
      { name: 'Client', sub: 'browser or app', kind: 'input', tag: 'EDGE' },
      { name: 'CDN', sub: 'static - cached at edge', kind: 'external', tag: 'EDGE' },
      { name: 'Load balancer', sub: 'health checks', kind: 'backend', tag: 'ENTRY' },
      { name: 'API service', sub: 'stateless - scales out', kind: 'focal', tag: 'CORE' },
      { name: 'Cache', sub: 'redis - hit before DB', kind: 'store', tag: 'FAST PATH' },
      { name: 'Database', sub: 'primary + replicas', kind: 'store', tag: 'TRUTH' },
    ],
    edgeLabels: ['HTTPS', 'FORWARD', 'ROUTE'],
    legend: [
      { kind: 'focal', text: 'THE COMPONENT YOU DESIGN' },
      { kind: 'store', text: 'STATE' },
      { kind: 'external', text: 'THIRD PARTY' },
      { kind: 'input', text: 'USER' },
    ],
    notes: 'Every system design answer is this diagram with different numbers. The client asks for bytes, the CDN answers most of them without touching your servers, the load balancer picks a healthy instance, the API service holds no state so it can be copied, the cache answers the repeated question, and the database is the only place that must be right. Interviewers grade you on knowing which box fails first and what the system does when it does.',
  },
  {
    course: 'modern-ai-engineering',
    slug: 'modern-ai-engineering-stack',
    title: 'The AI engineering stack',
    eyebrow: 'Pipeline',
    alt: 'Eight stages from data to production AI, arranged in two rows',
    desc: 'Eight stages of an AI product: data, foundation models, evaluation, prompting, retrieval, fine-tuning, agents, and production, split across two rows.',
    kind: 'flow',
    perRow: 4,
    gap: 56,
    minW: 176,
    nodeH: 88,
    top: 128,
    rowGap: 156,
    nodes: [
      { name: 'Data', sub: 'clean, labelled, versioned', kind: 'store', tag: 'STAGE 1' },
      { name: 'Foundation model', sub: 'buy, do not train', kind: 'external', tag: 'STAGE 2' },
      { name: 'Evaluation', sub: 'the gate before every change', kind: 'focal', tag: 'STAGE 3' },
      { name: 'Prompting', sub: 'cheapest lever first', kind: 'backend', tag: 'STAGE 4' },
      { name: 'Retrieval', sub: 'your data, at query time', kind: 'backend', tag: 'STAGE 5' },
      { name: 'Fine-tuning', sub: 'when prompting plateaus', kind: 'backend', tag: 'STAGE 6' },
      { name: 'Agents', sub: 'tools and loops', kind: 'backend', tag: 'STAGE 7' },
      { name: 'Production', sub: 'latency, cost, guardrails', kind: 'security', tag: 'STAGE 8' },
    ],
    legend: [
      { kind: 'focal', text: 'THE GATE' },
      { kind: 'store', text: 'DATA' },
      { kind: 'external', text: 'PROVIDER' },
      { kind: 'security', text: 'OPERATIONS' },
    ],
    notes: 'The stack is ordered by cost, not by novelty. Data comes first because a model cannot fix a bad corpus, the foundation model comes second because you rent it rather than train it, and evaluation comes third because without it every later change is a guess. Prompting, retrieval and fine-tuning are three answers to the same question in rising order of cost, agents add tools and loops on top, and production is where latency, spend and guardrails turn a demo into a product.',
  },
  {
    course: 'ai-engineering-placement',
    slug: 'ai-engineering-placement-tracks',
    title: 'Thirty-four modules, five tracks',
    eyebrow: 'Course map',
    alt: 'Layer stack of five tracks covering thirty-four placement modules',
    desc: 'Five tracks across thirty-four modules: foundations, machine learning, the LLM stack, production, and career.',
    kind: 'stack',
    bands: [
      { tag: 'T5', name: 'Career and capstone', sub: 'modules 19-23, 28-33 - portfolio, interviews, platforms', kind: 'focal' },
      { tag: 'T4', name: 'Production and safety', sub: 'modules 15-18, 27 - eval, MLOps, security, infra' },
      { tag: 'T3', name: 'LLM stack', sub: 'modules 11-14 - prompting, RAG, agents, fine-tuning' },
      { tag: 'T2', name: 'Machine learning', sub: 'modules 08-10 - ML, deep learning, transformers' },
      { tag: 'T1', name: 'Foundations', sub: 'modules 00-07 - CS, Python, SQL, DSA, Git, backend' },
    ],
    legend: [
      { kind: 'focal', text: 'WHAT YOU ARE HIRED FOR' },
      { kind: 'backend', text: 'SUPPORTING TRACK' },
    ],
    notes: 'Thirty-four modules sound like thirty-four subjects; they are five tracks. Foundations make you employable at all, machine learning makes you an ML candidate, the LLM stack makes you an AI engineering candidate in 2027, production and safety make you hirable at a company that already has users, and career plus capstone is what turns the other four into an offer. The top track is focal because it is the only one a recruiter sees.',
  },
  {
    course: 'operating-systems',
    slug: 'operating-systems-kernel',
    title: 'The kernel is the only door',
    eyebrow: 'Layer stack',
    alt: 'Layer stack from applications through the system call interface and kernel to hardware',
    desc: 'Four layers: applications, the system call interface, the kernel with its scheduler and virtual memory, and the hardware underneath.',
    kind: 'stack',
    bands: [
      { tag: 'L4', name: 'Applications', sub: 'browser, shell, your program' },
      { tag: 'L3', name: 'System call interface', sub: 'open, read, fork, mmap, ioctl' },
      { tag: 'L2', name: 'Kernel', sub: 'scheduler - virtual memory - VFS - drivers', kind: 'focal' },
      { tag: 'L1', name: 'Hardware', sub: 'CPU, RAM, disk, NIC, timers' },
    ],
    legend: [
      { kind: 'focal', text: 'THE LAYER EVERY QUESTION IS ABOUT' },
      { kind: 'backend', text: 'SUPPORTING LAYER' },
    ],
    notes: 'Every operating systems question is asked at one of four layers. Applications are what the user runs; the system call interface is the only legal way to ask the kernel for anything; the kernel owns the CPU, the memory, the files and the devices; and the hardware is what everything eventually becomes. The kernel is focal because scheduling, virtual memory, synchronisation, deadlock and file systems are all the same story told at that layer, and interviews almost never leave it.',
  },
  {
    course: 'computer-networks',
    slug: 'computer-networks-layers',
    title: 'Five layers, one packet',
    eyebrow: 'Layer stack',
    alt: 'Layer stack of application, transport, network, data link and physical layers',
    desc: 'Five layers of the TCP/IP model with the protocols that live in each, the transport layer marked as focal.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Application', sub: 'HTTP, DNS, SMTP, SSH' },
      { tag: 'L4', name: 'Transport', sub: 'TCP, UDP, ports, congestion control', kind: 'focal' },
      { tag: 'L3', name: 'Network', sub: 'IP, ICMP, routing, NAT' },
      { tag: 'L2', name: 'Data link', sub: 'Ethernet, MAC, ARP, VLAN' },
      { tag: 'L1', name: 'Physical', sub: 'bits, encoding, copper, fibre' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE MOST MARKS LIVE' },
      { kind: 'backend', text: 'SUPPORTING LAYER' },
    ],
    notes: 'The five layers are a contract, not a diagram to memorise. Each layer adds exactly one header, hands the packet down, and trusts the layer below to deliver it. Application names the service, transport guarantees delivery and orders it, network finds a path between machines, data link moves a frame across one hop, and physical moves bits across one wire. Transport is focal because TCP versus UDP, ports, and congestion control are the questions that separate a candidate who read the chapter from one who understood it.',
  },
  {
    course: 'database-management-systems',
    slug: 'database-management-systems-query-path',
    title: 'What happens to one SQL query',
    eyebrow: 'Pipeline',
    alt: 'A query path from SQL text through parser, optimizer, executor, buffer pool to disk',
    desc: 'Six stages: SQL text, parser, optimizer, executor, buffer pool, and disk, with the optimizer marked as the stage that decides cost.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'SQL text', sub: 'what you typed', kind: 'input', tag: 'INPUT' },
      { name: 'Parser', sub: 'syntax and semantics', kind: 'backend', tag: 'STAGE 1' },
      { name: 'Optimizer', sub: 'plan choice, cost model', kind: 'focal', tag: 'STAGE 2' },
      { name: 'Executor', sub: 'runs the chosen plan', kind: 'backend', tag: 'STAGE 3' },
      { name: 'Buffer pool', sub: 'pages in RAM', kind: 'store', tag: 'STAGE 4' },
      { name: 'Disk', sub: 'the only durable copy', kind: 'store', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE PERFORMANCE IS WON' },
      { kind: 'store', text: 'DATA' },
      { kind: 'backend', text: 'ENGINE' },
    ],
    notes: 'The same SQL can take a millisecond or a minute, and nothing about the text changed. The parser turns the text into a tree, the optimizer picks one plan out of many using statistics, the executor runs that plan, the buffer pool decides how much of it happens in RAM, and the disk pays for everything that does not fit. The optimizer is focal because indexing, joins, and the difference between a scan and a seek are all decisions it makes before a single row is read.',
  },
  {
    course: 'data-structures',
    slug: 'data-structures-map',
    title: 'Six structures, one trade-off',
    eyebrow: 'Coverage',
    alt: 'Six data structure families as cards, with complexity analysis as the focal card',
    desc: 'Six families: complexity analysis, arrays, linked lists, stacks and queues, hash tables, and trees and graphs.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Complexity', sub: 'the language every answer is scored in', tag: 'FOUNDATION', kind: 'focal' },
      { name: 'Arrays', sub: 'O(1) index, O(n) insert in the middle', tag: 'STRUCTURE 1' },
      { name: 'Linked lists', sub: 'O(1) insert, no random access', tag: 'STRUCTURE 2' },
      { name: 'Stacks + queues', sub: 'order is the whole point', tag: 'STRUCTURE 3' },
      { name: 'Hash tables', sub: 'average O(1), worst O(n)', tag: 'STRUCTURE 4' },
      { name: 'Trees + graphs', sub: 'hierarchy and connection', tag: 'STRUCTURE 5' },
    ],
    caption: 'Complexity is focal: the structure is right only if its cost is right.',
    legend: [
      { kind: 'focal', text: 'THE SCORING LANGUAGE' },
      { kind: 'backend', text: 'STRUCTURE FAMILY' },
    ],
    notes: 'A data structures interview is not a memory test about names; it is a cost argument. Arrays buy indexing and pay for insertion, linked lists buy insertion and pay for access, stacks and queues buy order, hash tables buy average constant time and pay in the worst case, and trees and graphs buy structure at the price of pointer chasing. Complexity is focal because every one of those sentences is a complexity sentence, and the interviewer is scoring the sentence, not the structure.',
  },
  {
    course: 'algorithms',
    slug: 'algorithms-paradigms',
    title: 'Four ways to solve it',
    eyebrow: 'Paradigms',
    alt: 'Four algorithm paradigms in order: brute force, divide and conquer, greedy, dynamic programming',
    desc: 'Four design paradigms in rising order of sophistication: brute force, divide and conquer, greedy, and dynamic programming.',
    kind: 'flow',
    perRow: 4,
    gap: 48,
    minW: 172,
    nodeH: 96,
    nodes: [
      { name: 'Brute force', sub: 'try everything', kind: 'input', tag: 'PARADIGM 1' },
      { name: 'Divide + conquer', sub: 'split, solve, merge', kind: 'backend', tag: 'PARADIGM 2' },
      { name: 'Greedy', sub: 'local best, then prove', kind: 'backend', tag: 'PARADIGM 3' },
      { name: 'Dynamic programming', sub: 'memoise the overlaps', kind: 'focal', tag: 'PARADIGM 4' },
    ],
    edgeLabels: ['SPLIT', 'PROVE', 'MEMO'],
    legend: [
      { kind: 'focal', text: 'WHERE MOST HARD PROBLEMS LAND' },
      { kind: 'backend', text: 'PARADIGM' },
      { kind: 'input', text: 'STARTING POINT' },
    ],
    notes: 'Every algorithm question starts as brute force, and the four paradigms are four honest ways to beat it. Divide and conquer pays when the parts are independent, greedy pays when a local choice can be proved globally safe, and dynamic programming pays when the same subproblem keeps coming back. DP is focal because it is the paradigm that decides most hard interviews, and because the other three are usually the argument you make before you get there.',
  },
  {
    course: 'oop-cpp',
    slug: 'oop-cpp-pillars',
    title: 'Six ideas that hold C++ together',
    eyebrow: 'Coverage',
    alt: 'Six C++ object-oriented topics as cards, with polymorphism as the focal card',
    desc: 'Six topics: classes and objects, inheritance, polymorphism, templates, RAII and exceptions, and the STL.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Classes + objects', sub: 'state and behaviour in one type', tag: 'TOPIC 1' },
      { name: 'Inheritance', sub: 'is-a, and the slicing trap', tag: 'TOPIC 2' },
      { name: 'Polymorphism', sub: 'virtual dispatch through a base pointer', tag: 'TOPIC 3', kind: 'focal' },
      { name: 'Templates', sub: 'compile-time polymorphism', tag: 'TOPIC 4' },
      { name: 'RAII + exceptions', sub: 'destructors do the cleanup', tag: 'TOPIC 5' },
      { name: 'STL', sub: 'containers, iterators, algorithms', tag: 'TOPIC 6' },
    ],
    caption: 'Polymorphism is focal: it is the idea every other topic is measured against.',
    legend: [
      { kind: 'focal', text: 'THE CORE IDEA' },
      { kind: 'backend', text: 'SUPPORTING TOPIC' },
    ],
    notes: 'C++ object orientation is six ideas that only work together. Classes put state and behaviour in one place, inheritance expresses is-a and immediately creates the slicing trap, polymorphism makes a base pointer call the derived behaviour, templates do the same dispatch at compile time, RAII guarantees cleanup because destructors run, and the STL is the proof that all five compose. Polymorphism is focal because virtual dispatch, the vtable, and the cost of a virtual call are what an interviewer probes first.',
  },
  {
    course: 'c-programming',
    slug: 'c-programming-build',
    title: 'From .c to an executable',
    eyebrow: 'Pipeline',
    alt: 'Six build stages from source file through preprocessor, compiler, assembler, linker to executable',
    desc: 'Six stages: source file, preprocessor, compiler, assembler, linker, and the executable, with the compiler marked as focal.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Source .c', sub: 'what you wrote', kind: 'input', tag: 'INPUT' },
      { name: 'Preprocessor', sub: '#include, #define, #ifdef', kind: 'backend', tag: 'STAGE 1' },
      { name: 'Compiler', sub: 'C to assembly code', kind: 'focal', tag: 'STAGE 2' },
      { name: 'Assembler', sub: 'assembly to object code', kind: 'backend', tag: 'STAGE 3' },
      { name: 'Linker', sub: 'symbols + libraries', kind: 'backend', tag: 'STAGE 4' },
      { name: 'Executable', sub: 'what the OS loads', kind: 'store', tag: 'OUTPUT' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE MOST BUGS ARE BORN' },
      { kind: 'backend', text: 'BUILD STAGE' },
      { kind: 'store', text: 'ARTEFACT' },
    ],
    notes: 'C is the language where the build is part of the language. The preprocessor pastes text before the compiler ever sees it, the compiler turns C into assembly and is the stage that warns you about the bug you are about to ship, the assembler turns that into object code, and the linker resolves the symbols across files and libraries. The compiler is focal because undefined behaviour, pointer arithmetic, and the difference between a warning and an error are all decided there.',
  },
  {
    course: 'java',
    slug: 'java-runtime-stack',
    title: 'Where Java actually runs',
    eyebrow: 'Layer stack',
    alt: 'Layer stack from Java source through javac and the JVM to the operating system',
    desc: 'Four layers: Java source, javac, the JVM with its class loader and garbage collector, and the operating system.',
    kind: 'stack',
    bands: [
      { tag: 'L4', name: 'Your source', sub: '.java files - one class per file' },
      { tag: 'L3', name: 'javac', sub: 'compiles to platform-neutral bytecode' },
      { tag: 'L2', name: 'JVM', sub: 'class loader - heap - GC - JIT', kind: 'focal' },
      { tag: 'L1', name: 'Operating system', sub: 'threads, files, sockets, memory' },
    ],
    legend: [
      { kind: 'focal', text: 'THE LAYER INTERVIEWS TARGET' },
      { kind: 'backend', text: 'SUPPORTING LAYER' },
    ],
    notes: 'Java is four layers, and the interesting one is the third. Source compiles to bytecode that no CPU executes directly, the JVM loads that bytecode, lays objects out on a heap it owns, reclaims them with a garbage collector, and compiles the hot paths to native code at runtime. The JVM is focal because memory leaks, stop-the-world pauses, class loading, and the difference between a stack and a heap are all questions about that one box, not about the language.',
  },
  {
    course: 'computer-architecture',
    slug: 'computer-architecture-memory-hierarchy',
    title: 'The memory hierarchy is the whole subject',
    eyebrow: 'Layer stack',
    alt: 'Memory hierarchy from registers through cache and RAM to SSD and network',
    desc: 'Five levels of memory from registers to network, each larger and slower than the one above, with main memory marked as focal.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Registers', sub: 'a few hundred bytes - one cycle' },
      { tag: 'L4', name: 'Cache', sub: 'L1, L2, L3 - a few cycles' },
      { tag: 'L3', name: 'Main memory', sub: 'gigabytes - about a hundred cycles', kind: 'focal' },
      { tag: 'L2', name: 'SSD', sub: 'terabytes - tens of microseconds' },
      { tag: 'L1', name: 'Network', sub: 'milliseconds and up' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE PROGRAM LIVES' },
      { kind: 'backend', text: 'CACHE LEVEL' },
    ],
    notes: 'Computer architecture is one trade-off repeated five times: the closer a level is to the CPU, the faster and smaller it is. Registers hold what the next instruction needs, cache holds what the next thousand instructions need, main memory holds the program, and SSD and network hold everything that must survive a reboot. Main memory is focal because virtual memory, page tables, and the cache miss that costs you a hundred cycles are all measured against it, and that is what the numericals ask.',
  },
  {
    course: 'digital-logic',
    slug: 'digital-logic-abstraction',
    title: 'From a truth table to a state machine',
    eyebrow: 'Pipeline',
    alt: 'Five stages from logic gates through Boolean algebra and K-maps to combinational and sequential circuits',
    desc: 'Five stages: gates, Boolean algebra, Karnaugh maps, combinational circuits, and sequential circuits, with sequential logic marked as focal.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Gates', sub: 'AND, OR, NOT, XOR', kind: 'input', tag: 'LEVEL 1' },
      { name: 'Boolean algebra', sub: 'simplify by identity', kind: 'backend', tag: 'LEVEL 2' },
      { name: 'K-maps', sub: 'simplify by grouping', kind: 'backend', tag: 'LEVEL 3' },
      { name: 'Combinational', sub: 'no memory, output only', kind: 'backend', tag: 'LEVEL 4' },
      { name: 'Sequential', sub: 'flip-flops hold state', kind: 'focal', tag: 'LEVEL 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE STATE APPEARS' },
      { kind: 'backend', text: 'BUILDING BLOCK' },
      { kind: 'input', text: 'PRIMITIVE' },
    ],
    notes: 'Digital logic climbs five levels, and the climb is the point. Gates are the physics, Boolean algebra is the algebra that lets you simplify without drawing anything, Karnaugh maps are the same simplification done visually, combinational circuits compute an output from inputs with no memory at all, and sequential circuits add flip-flops so the circuit can remember. Sequential logic is focal because the moment a circuit remembers, it becomes a state machine, and counters, registers and memory all follow from that one step.',
  },
  {
    course: 'compiler-design',
    slug: 'compiler-design-passes',
    title: 'Six passes, one program',
    eyebrow: 'Pipeline',
    alt: 'Six compiler stages from source through lexer, parser, type checker, IR and code generation',
    desc: 'Six passes: source, lexer, parser, type checker, intermediate representation, and code generation, with the IR marked as focal.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Source', sub: 'characters', kind: 'input', tag: 'INPUT' },
      { name: 'Lexer', sub: 'tokens', kind: 'backend', tag: 'FRONT END' },
      { name: 'Parser', sub: 'syntax tree', kind: 'backend', tag: 'FRONT END' },
      { name: 'Type checker', sub: 'semantic rules', kind: 'backend', tag: 'MIDDLE' },
      { name: 'IR', sub: 'machine-independent form', kind: 'focal', tag: 'MIDDLE' },
      { name: 'Codegen', sub: 'target instructions', kind: 'store', tag: 'BACK END' },
    ],
    legend: [
      { kind: 'focal', text: 'THE HANDOFF POINT' },
      { kind: 'backend', text: 'PASS' },
      { kind: 'store', text: 'OUTPUT' },
    ],
    notes: 'A compiler is six passes, and each pass is a smaller, dumber program than the whole. The lexer turns characters into tokens, the parser turns tokens into a tree using the grammar, the type checker enforces the language rules, the IR turns that tree into a form no machine owns, and codegen turns the IR into instructions for one machine. The IR is focal because it is the seam: every front end can feed every back end only because the IR exists, which is why one compiler can target many CPUs.',
  },
  {
    course: 'theory-of-computation',
    slug: 'theory-of-computation-hierarchy',
    title: 'Five machines, five languages',
    eyebrow: 'Layer stack',
    alt: 'The language hierarchy from regular languages through context-free to recursively enumerable',
    desc: 'Five levels of the language hierarchy: regular, context-free, context-sensitive, recursive, and recursively enumerable, with context-free marked focal.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Recursively enumerable', sub: 'Turing machine - may not halt' },
      { tag: 'L4', name: 'Recursive', sub: 'Turing machine that always halts' },
      { tag: 'L3', name: 'Context-sensitive', sub: 'linear bounded automaton' },
      { tag: 'L2', name: 'Context-free', sub: 'CFG, PDA - nested structure', kind: 'focal' },
      { tag: 'L1', name: 'Regular', sub: 'DFA, NFA, regex - no counting' },
    ],
    legend: [
      { kind: 'focal', text: 'THE MOST ASKED LEVEL' },
      { kind: 'backend', text: 'LANGUAGE CLASS' },
    ],
    notes: 'The hierarchy is five answers to one question: how much memory does a machine need to recognise a language? A regular language needs none beyond its current state, so a DFA suffices and no regex can count to two. A context-free language needs a stack, which is why a PDA and a CFG describe the same class and why nested brackets work but equal counts do not. Everything above needs an unbounded tape, and the top level is the one where the machine might never stop. Context-free is focal because grammars, parsing, and the pumping lemma questions all live there.',
  },
  {
    course: 'discrete-mathematics',
    slug: 'discrete-mathematics-toolkit',
    title: 'Six tools, one proof',
    eyebrow: 'Coverage',
    alt: 'Six discrete mathematics topics as cards, with proof techniques as the focal card',
    desc: 'Six topics: sets, logic, predicates, proof techniques, combinatorics, recurrences, and relations, with proofs marked focal.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Sets', sub: 'the vocabulary everything is built from', tag: 'TOOL 1' },
      { name: 'Logic', sub: 'and, or, not, implication, truth', tag: 'TOOL 2' },
      { name: 'Predicates', sub: 'quantifiers over a domain', tag: 'TOOL 3' },
      { name: 'Proofs', sub: 'direct, contradiction, induction', tag: 'TOOL 4', kind: 'focal' },
      { name: 'Combinatorics', sub: 'counting without listing', tag: 'TOOL 5' },
      { name: 'Recurrences', sub: 'cost of a recursive algorithm', tag: 'TOOL 6' },
    ],
    caption: 'Proofs are focal: every other tool is only useful once you can argue with it.',
    legend: [
      { kind: 'focal', text: 'THE DELIVERABLE' },
      { kind: 'backend', text: 'SUPPORTING TOOL' },
    ],
    notes: 'Discrete mathematics looks like six unrelated chapters and is really one skill: making an argument that survives scrutiny. Sets give you the objects, logic and predicates give you the sentences, proof techniques give you the valid moves, and combinatorics and recurrences give you the quantities those proofs are about. Proofs are focal because a GATE or interview question rarely asks you to compute something; it asks you to show that the computation is correct, and that is a proof.',
  },
  {
    course: 'engineering-mathematics',
    slug: 'engineering-mathematics-toolkit',
    title: 'Seven branches, one language',
    eyebrow: 'Coverage',
    alt: 'Seven engineering mathematics branches as cards, with linear algebra as the focal card',
    desc: 'Seven branches: linear algebra, single and multivariable calculus, differential equations, complex analysis, probability, and numerical methods.',
    kind: 'grid',
    cols: 4,
    cardW: 200,
    cardH: 124,
    cards: [
      { name: 'Linear algebra', sub: 'vectors, matrices, eigenvalues', tag: 'BRANCH 1', kind: 'focal' },
      { name: 'Calculus I', sub: 'limits, derivatives, integrals', tag: 'BRANCH 2' },
      { name: 'Calculus II', sub: 'partials, gradients, multiple integrals', tag: 'BRANCH 3' },
      { name: 'Differential eq.', sub: 'rates that depend on the state', tag: 'BRANCH 4' },
      { name: 'Complex analysis', sub: 'contours, residues, transforms', tag: 'BRANCH 5' },
      { name: 'Probability', sub: 'distributions, expectation, tests', tag: 'BRANCH 6' },
      { name: 'Numerical methods', sub: 'solving what has no closed form', tag: 'BRANCH 7' },
    ],
    caption: 'Linear algebra is focal: it is the branch machine learning actually runs on.',
    legend: [
      { kind: 'focal', text: 'THE ONE THAT COMPOUNDS' },
      { kind: 'backend', text: 'SUPPORTING BRANCH' },
    ],
    notes: 'Engineering mathematics is seven branches of one language, and the exam samples all of them. Linear algebra is focal because it is the only branch that compounds: gradients, embeddings, attention, PCA, and every neural network layer are matrix operations, so time spent there pays twice - once for the paper and once for the AI work. Calculus supplies the derivatives that training needs, probability supplies the uncertainty, and the rest are tools for the problems that have no clean closed form.',
  },
  {
    course: 'machine-learning',
    slug: 'machine-learning-loop',
    title: 'The supervised learning loop',
    eyebrow: 'Process',
    alt: 'Five stages of a supervised learning run from data through split, model, loss and evaluation',
    desc: 'Five stages: data, train and test split, model, loss and optimizer, and evaluation, with the model marked as focal.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Data', sub: 'features and labels', kind: 'input', tag: 'STAGE 1' },
      { name: 'Split', sub: 'train, validation, test', kind: 'backend', tag: 'STAGE 2' },
      { name: 'Model', sub: 'the hypothesis class', kind: 'focal', tag: 'STAGE 3' },
      { name: 'Loss + optimiser', sub: 'what "better" means', kind: 'backend', tag: 'STAGE 4' },
      { name: 'Evaluation', sub: 'does it generalise?', kind: 'backend', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE CHOICE THAT MATTERS' },
      { kind: 'backend', text: 'STAGE' },
      { kind: 'input', text: 'INPUT' },
    ],
    notes: 'Every supervised model is the same five stages with different choices. The data decides what can be learned, the split decides whether the answer is honest, the model decides which functions are reachable, the loss and optimiser decide which one is picked, and evaluation decides whether the whole thing generalises or just memorised. The model is focal because linear regression, logistic regression, trees, ensembles, SVMs and neural networks are all the same loop with a different third box.',
  },
  {
    course: 'artificial-intelligence',
    slug: 'artificial-intelligence-agenda',
    title: 'What an AI agent is asked to do',
    eyebrow: 'Coverage',
    alt: 'Six AI problem families as cards, with search as the focal card',
    desc: 'Six problem families: agents, search, informed search, adversarial search, constraint satisfaction, and knowledge representation.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Agents', sub: 'perceive, decide, act, repeat', tag: 'FRAME' },
      { name: 'Search', sub: 'BFS, DFS, uniform cost', tag: 'FAMILY 1', kind: 'focal' },
      { name: 'Informed search', sub: 'heuristics and A*', tag: 'FAMILY 2' },
      { name: 'Adversarial', sub: 'minimax and pruning', tag: 'FAMILY 3' },
      { name: 'Constraints', sub: 'CSP, backtracking, arc consistency', tag: 'FAMILY 4' },
      { name: 'Knowledge', sub: 'logic, inference, planning', tag: 'FAMILY 5' },
    ],
    caption: 'Search is focal: every other family is a variation on choosing the next move.',
    legend: [
      { kind: 'focal', text: 'THE CORE ALGORITHM' },
      { kind: 'backend', text: 'PROBLEM FAMILY' },
    ],
    notes: 'Classical AI is one frame and five families. The frame is the agent: it perceives, decides, and acts in a loop. The families are all about the decide step - uninformed search when you have nothing to guide you, informed search when you have a heuristic, adversarial search when someone else is choosing too, constraint satisfaction when the answer must satisfy rules, and knowledge representation when the rules themselves must be written down and reasoned over. Search is focal because A*, minimax, and backtracking are all search with a different frontier.',
  },
  {
    course: 'applied-ai',
    slug: 'applied-ai-assembly',
    title: 'Four parts, one application',
    eyebrow: 'Architecture',
    alt: 'Four applied AI parts in sequence: model API, orchestration, retrieval, and generative media',
    desc: 'Four parts: the model API, orchestration with LangChain, retrieval over your own data, and generative media.',
    kind: 'flow',
    perRow: 4,
    gap: 56,
    minW: 180,
    nodeH: 96,
    nodes: [
      { name: 'Model API', sub: 'the rented brain', kind: 'external', tag: 'PART 1' },
      { name: 'Orchestration', sub: 'LangChain chains and tools', kind: 'focal', tag: 'PART 2' },
      { name: 'Retrieval', sub: 'your data, embedded', kind: 'store', tag: 'PART 3' },
      { name: 'Generative media', sub: 'vision and image models', kind: 'backend', tag: 'PART 4' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE WORK IS' },
      { kind: 'external', text: 'PROVIDER' },
      { kind: 'store', text: 'YOUR DATA' },
    ],
    notes: 'An applied AI product is four parts bolted together, and only one of them is the model. The model API is rented and swappable, orchestration is the code that decides what to send and what to do with the answer, retrieval is the part that makes the answer about your data instead of the internet, and generative media extends the same pattern to images and video. Orchestration is focal because that is where the engineering is: retries, tool calls, prompt assembly, and the cost of a bad chain.',
  },
  {
    course: 'ai-agent-engineer',
    slug: 'ai-agent-engineer-phases',
    title: 'Six phases from backend to agent engineer',
    eyebrow: 'Plan',
    alt: 'Six phases from backend hardening through Python, RAG, agents, production and portfolio',
    desc: 'Six phases: backend hardening, Python and FastAPI, LLM and RAG theory, agents with LangGraph and MCP, production hardening, and portfolio.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Backend hardening', sub: 'Laravel and API fundamentals', kind: 'backend', tag: 'PHASE 0' },
      { name: 'Python + FastAPI', sub: 'async, typed, tested', kind: 'backend', tag: 'PHASE 1' },
      { name: 'LLM + RAG theory', sub: 'embeddings, retrieval, evals', kind: 'backend', tag: 'PHASE 2' },
      { name: 'Agents', sub: 'LangGraph, CrewAI, MCP', kind: 'focal', tag: 'PHASE 3' },
      { name: 'Production', sub: 'observability, cost, safety', kind: 'security', tag: 'PHASE 4' },
      { name: 'Portfolio', sub: 'proof, positioning, offers', kind: 'external', tag: 'PHASE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE ROLE YOU ARE AIMING AT' },
      { kind: 'security', text: 'HARDENING' },
      { kind: 'external', text: 'MARKET' },
    ],
    notes: 'The route assumes you already write backend code, and it spends that advantage deliberately. Phase 0 hardens what you know, phase 1 adds the Python and async that every AI service is written in, phase 2 adds the theory that separates a caller of APIs from an engineer, phase 3 is the role itself, phase 4 makes you safe to hire, and phase 5 turns the work into evidence. Agents are focal because that is the job title, but each earlier phase is the reason the later one is credible.',
  },
  {
    course: 'ai-powered-learning',
    slug: 'ai-powered-learning-loop',
    title: 'Six moves that make AI study work',
    eyebrow: 'Coverage',
    alt: 'Six AI learning techniques as cards, with active recall as the focal card',
    desc: 'Six techniques: prompts, the learn-anything blueprint, concept mastery, active recall, code practice, and summarisation.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Prompts', sub: 'ask for the shape, not the answer', tag: 'MOVE 1' },
      { name: 'Blueprint', sub: 'map the topic before you read', tag: 'MOVE 2' },
      { name: 'Concept mastery', sub: 'explain, then find the gap', tag: 'MOVE 3' },
      { name: 'Active recall', sub: 'close the notes and answer', tag: 'MOVE 4', kind: 'focal' },
      { name: 'Code with AI', sub: 'DSA patterns, not solutions', tag: 'MOVE 5' },
      { name: 'Summarise', sub: 'compress, then test the compression', tag: 'MOVE 6' },
    ],
    caption: 'Active recall is focal: every other move only sets it up.',
    legend: [
      { kind: 'focal', text: 'THE MOVE THAT MOVES MEMORY' },
      { kind: 'backend', text: 'SUPPORTING MOVE' },
    ],
    notes: 'AI makes reading cheap, which is exactly why reading stops working. The six moves are arranged so that the expensive step - retrieving the idea from your own head - is protected. Prompts and the blueprint set up what to learn, concept mastery and summarisation compress it, code practice makes it concrete, and active recall is where the learning actually happens. Recall is focal because a model can explain something perfectly and leave you exactly as ignorant as before.',
  },
  {
    course: 'big-data',
    slug: 'big-data-pipeline',
    title: 'From files to a model',
    eyebrow: 'Pipeline',
    alt: 'Five stages from raw data through HDFS, MapReduce and Spark to MLlib',
    desc: 'Five stages: raw sources, HDFS storage, distributed compute, Spark, and MLlib for modelling.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Sources', sub: 'logs, events, files', kind: 'input', tag: 'STAGE 1' },
      { name: 'HDFS', sub: 'blocks, replicas, NameNode', kind: 'store', tag: 'STAGE 2' },
      { name: 'MapReduce', sub: 'map, shuffle, reduce', kind: 'backend', tag: 'STAGE 3' },
      { name: 'Spark', sub: 'in-memory DAG execution', kind: 'focal', tag: 'STAGE 4' },
      { name: 'MLlib', sub: 'distributed model training', kind: 'backend', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE ENGINE THAT WON' },
      { kind: 'store', text: 'STORAGE' },
      { kind: 'backend', text: 'COMPUTE' },
    ],
    notes: 'Big data is one pipeline with a storage problem and a compute problem. Sources are too large for one machine, HDFS solves that by splitting files into blocks and replicating them, MapReduce solves the compute by moving code to the data, and Spark replaces the disk-heavy shuffle with an in-memory DAG. MLlib is the same compute pointed at model training. Spark is focal because it is what a job interview means by big data today, and because "why is Spark faster than MapReduce" is the question that reveals whether you understand the shuffle.',
  },
  {
    course: 'cloud-computing',
    slug: 'cloud-computing-services',
    title: 'Six services, one account',
    eyebrow: 'Coverage',
    alt: 'Six cloud service families as cards, with virtualization as the focal card',
    desc: 'Six families: virtualization, compute, storage, database, networking, and security, with virtualization marked focal.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Virtualization', sub: 'the trick the cloud is built on', tag: 'FOUNDATION', kind: 'focal' },
      { name: 'Compute', sub: 'instances, containers, functions', tag: 'FAMILY 1' },
      { name: 'Storage', sub: 'object, block, file', tag: 'FAMILY 2' },
      { name: 'Database', sub: 'managed relational and NoSQL', tag: 'FAMILY 3' },
      { name: 'Networking', sub: 'VPC, subnets, load balancing', tag: 'FAMILY 4' },
      { name: 'Security', sub: 'IAM, keys, audit trails', tag: 'FAMILY 5' },
    ],
    caption: 'Virtualization is focal: every other service is a product built on it.',
    legend: [
      { kind: 'focal', text: 'THE MECHANISM' },
      { kind: 'backend', text: 'SERVICE FAMILY' },
    ],
    notes: 'The cloud is not a place; it is a business built on one mechanism and five product families. Virtualization lets one physical machine pretend to be many, which is what makes elastic compute, cheap storage, and managed databases economically possible. Compute, storage, database, networking and security are the five things you actually buy, and each has a shared-responsibility line you must be able to state. Virtualization is focal because "what is a hypervisor" and "what is a container versus a VM" are the questions that test whether you know what you rented.',
  },
  {
    course: 'devops',
    slug: 'devops-delivery-loop',
    title: 'Commit to production, in six steps',
    eyebrow: 'Pipeline',
    alt: 'Six delivery steps from commit through build, test, package, deploy and monitor',
    desc: 'Six steps: commit, build, test, package, deploy, and monitor, with the CI/CD boundary marked as focal.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Commit', sub: 'small, reviewed, reversible', kind: 'input', tag: 'STEP 1' },
      { name: 'Build', sub: 'reproducible artefact', kind: 'backend', tag: 'STEP 2' },
      { name: 'Test', sub: 'unit, integration, smoke', kind: 'backend', tag: 'STEP 3' },
      { name: 'Package', sub: 'image, tagged by digest', kind: 'store', tag: 'STEP 4' },
      { name: 'Deploy', sub: 'blue-green or canary', kind: 'focal', tag: 'STEP 5' },
      { name: 'Monitor', sub: 'logs, metrics, alerts', kind: 'security', tag: 'STEP 6' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE RISK IS TAKEN' },
      { kind: 'store', text: 'ARTEFACT' },
      { kind: 'security', text: 'FEEDBACK' },
    ],
    notes: 'DevOps is six steps that must be boring. A commit should be small enough to revert, a build should produce the same artefact every time, tests should fail before users do, a package should be tagged by digest rather than by "latest", a deploy should be reversible within a minute, and monitoring should tell you before a customer does. Deploy is focal because it is the only step where a mistake reaches a user, which is why blue-green, canaries, and rollbacks exist.',
  },
  {
    course: 'cyber-security',
    slug: 'cyber-security-layers',
    title: 'Five layers an attacker has to cross',
    eyebrow: 'Defence',
    alt: 'Five defence layers from perimeter through network, host and application to identity',
    desc: 'Five defence layers: perimeter, network, host, application, and identity, with identity marked as focal.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Identity', sub: 'who you are, what you may do', kind: 'focal' },
      { tag: 'L4', name: 'Application', sub: 'input validation, authz, sessions' },
      { tag: 'L3', name: 'Host', sub: 'patching, hardening, least privilege' },
      { tag: 'L2', name: 'Network', sub: 'segmentation, TLS, firewalls' },
      { tag: 'L1', name: 'Perimeter', sub: 'WAF, DDoS, DNS, email' },
    ],
    legend: [
      { kind: 'focal', text: 'THE LAYER THAT FAILS LAST' },
      { kind: 'backend', text: 'DEFENCE LAYER' },
    ],
    notes: 'A breach is a chain, not a single mistake, and the five layers are the places the chain can be cut. The perimeter absorbs noise, the network limits how far a foothold travels, the host limits what a compromised process can do, the application decides whether the input was trusted, and identity decides whether the stolen credential was worth stealing. Identity is focal because almost every modern breach ends there: phishing, token theft, over-privileged service accounts, and missing MFA.',
  },
  {
    course: 'information-security',
    slug: 'information-security-crypto-path',
    title: 'What happens to a message',
    eyebrow: 'Flow',
    alt: 'Five stages of a protected message: plaintext, encryption, ciphertext, channel, decryption',
    desc: 'Five stages: plaintext, encryption with a key, ciphertext, the channel, and decryption at the receiver.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Plaintext', sub: 'the message', kind: 'input', tag: 'STAGE 1' },
      { name: 'Encrypt', sub: 'cipher plus key', kind: 'focal', tag: 'STAGE 2' },
      { name: 'Ciphertext', sub: 'indistinguishable bytes', kind: 'store', tag: 'STAGE 3' },
      { name: 'Channel', sub: 'assume it is watched', kind: 'external', tag: 'STAGE 4' },
      { name: 'Decrypt', sub: 'same key, or the pair', kind: 'backend', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE ONE OPERATION THAT MATTERS' },
      { kind: 'external', text: 'UNTRUSTED' },
      { kind: 'store', text: 'PROTECTED DATA' },
    ],
    notes: 'Every security control in the course is a variation on this one path. Plaintext goes into a cipher with a key, the output is indistinguishable from random, the channel is assumed hostile, and the receiver reverses the operation with the same key or its pair. Symmetric and asymmetric ciphers differ only in which keys exist, hashing drops the reverse step, and PKI is the problem of trusting the key you were given. Encryption is focal because confidentiality, integrity, signatures, and banking security are all arguments about that one box.',
  },
  {
    course: 'web-development',
    slug: 'web-development-stack',
    title: 'Five layers in the browser',
    eyebrow: 'Layer stack',
    alt: 'Layer stack from HTML through CSS, JavaScript and the DOM to React components',
    desc: 'Five layers: HTML for structure, CSS for presentation, JavaScript for behaviour, the DOM as the bridge, and React for components.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'React', sub: 'components, state, reconciliation' },
      { tag: 'L4', name: 'DOM', sub: 'the tree the browser builds', kind: 'focal' },
      { tag: 'L3', name: 'JavaScript', sub: 'logic, events, async, modules' },
      { tag: 'L2', name: 'CSS', sub: 'layout, box model, responsive rules' },
      { tag: 'L1', name: 'HTML', sub: 'document structure and semantics' },
    ],
    legend: [
      { kind: 'focal', text: 'THE LAYER EVERYTHING TOUCHES' },
      { kind: 'backend', text: 'BROWSER LAYER' },
    ],
    notes: 'A web page is five layers, each answering one question and none of them replacing another. HTML says what the content is, CSS says how it looks, JavaScript says what happens, the DOM is the live tree that all three operate on, and React is a component layer that writes to the DOM for you. The DOM is focal because it is the meeting point: every bug that "should not happen" is usually a misunderstanding of when the tree is updated versus when your code runs.',
  },
  {
    course: 'laravel',
    slug: 'laravel-request-lifecycle',
    title: 'One request through Laravel',
    eyebrow: 'Lifecycle',
    alt: 'Six stages of a Laravel request: request, router, middleware, controller, Eloquent, response',
    desc: 'Six stages: the incoming request, the router, middleware, the controller, Eloquent, and the response.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Request', sub: 'HTTP in', kind: 'input', tag: 'STEP 1' },
      { name: 'Router', sub: 'route to a handler', kind: 'backend', tag: 'STEP 2' },
      { name: 'Middleware', sub: 'auth, throttle, CORS', kind: 'security', tag: 'STEP 3' },
      { name: 'Controller', sub: 'validate and decide', kind: 'backend', tag: 'STEP 4' },
      { name: 'Eloquent', sub: 'models, relations, queries', kind: 'focal', tag: 'STEP 5' },
      { name: 'Response', sub: 'JSON or Blade view', kind: 'store', tag: 'STEP 6' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE N+1 HIDES' },
      { kind: 'security', text: 'GATE' },
      { kind: 'store', text: 'OUTPUT' },
    ],
    notes: 'Laravel is a request pipeline, and every framework question is a question about one stage. The router picks the handler, middleware decides whether the request is allowed to continue, the controller validates and decides, Eloquent loads the data, and the response renders it. Eloquent is focal because the N+1 query, lazy versus eager loading, and the cost of a relationship are the mistakes that reach production, and they are all made in that one box.',
  },
  {
    course: 'blockchain',
    slug: 'blockchain-block-path',
    title: 'How a transaction becomes final',
    eyebrow: 'Pipeline',
    alt: 'Five stages from a signed transaction through the mempool and consensus to a final chain',
    desc: 'Five stages: a signed transaction, the mempool, a candidate block, consensus, and the final chain.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Transaction', sub: 'signed by the sender', kind: 'input', tag: 'STAGE 1' },
      { name: 'Mempool', sub: 'waiting, fee-ordered', kind: 'store', tag: 'STAGE 2' },
      { name: 'Block', sub: 'hashed, linked to parent', kind: 'backend', tag: 'STAGE 3' },
      { name: 'Consensus', sub: 'PoW or PoS agreement', kind: 'focal', tag: 'STAGE 4' },
      { name: 'Chain', sub: 'final once buried', kind: 'store', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE HARD PROBLEM' },
      { kind: 'store', text: 'LEDGER STATE' },
      { kind: 'backend', text: 'BLOCK' },
    ],
    notes: 'A blockchain is five stages and one hard question. A signed transaction arrives, waits in a mempool ordered by fee, gets included in a block that hashes its parent, and becomes final only after the network agrees on that block. The hard question is the fourth box: proof of work answers it with electricity, proof of stake with locked capital, and every attack on the system is an attack on how that agreement is reached. Consensus is focal because trustlessness, finality, and the 51 percent argument all live there.',
  },
  {
    course: 'software-engineering',
    slug: 'software-engineering-lifecycle',
    title: 'Five stages of a software lifetime',
    eyebrow: 'Lifecycle',
    alt: 'Five lifecycle stages: requirements, design, implementation, testing and maintenance',
    desc: 'Five stages: requirements, architectural design, implementation, testing, and maintenance, with design marked focal.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Requirements', sub: 'what and for whom', kind: 'input', tag: 'STAGE 1' },
      { name: 'Design', sub: 'structure before code', kind: 'focal', tag: 'STAGE 2' },
      { name: 'Implementation', sub: 'code and review', kind: 'backend', tag: 'STAGE 3' },
      { name: 'Testing', sub: 'does it meet the spec?', kind: 'backend', tag: 'STAGE 4' },
      { name: 'Maintenance', sub: 'the longest stage', kind: 'store', tag: 'STAGE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE COST IS DECIDED' },
      { kind: 'backend', text: 'STAGE' },
      { kind: 'store', text: 'LONG TAIL' },
    ],
    notes: 'The lifecycle is five stages, and the exam asks about all five while the job lives in the last one. Requirements decide what is built, design decides how, implementation and testing decide whether it works, and maintenance is where most of the money is spent. Design is focal because a defect fixed at the design stage costs a sentence while the same defect found in production costs a release, and every process model in the course exists to move decisions earlier.',
  },
  {
    course: 'python-programming',
    slug: 'python-programming-map',
    title: 'Six things Python is made of',
    eyebrow: 'Coverage',
    alt: 'Six Python topic areas as cards, with functions as the focal card',
    desc: 'Six areas: types and operators, control flow, collections, functions, objects, and the standard library.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Types + operators', sub: 'int, float, str, bool, truthiness', tag: 'AREA 1' },
      { name: 'Control flow', sub: 'if, for, while, comprehensions', tag: 'AREA 2' },
      { name: 'Collections', sub: 'list, dict, set, tuple, slicing', tag: 'AREA 3' },
      { name: 'Functions', sub: 'arguments, scope, return, lambda', tag: 'AREA 4', kind: 'focal' },
      { name: 'Objects', sub: 'classes, methods, inheritance', tag: 'AREA 5' },
      { name: 'Standard library', sub: 'pathlib, json, datetime, itertools', tag: 'AREA 6' },
    ],
    caption: 'Functions are focal: they are the line between a script and a program.',
    legend: [
      { kind: 'focal', text: 'THE STEP THAT MATTERS' },
      { kind: 'backend', text: 'TOPIC AREA' },
    ],
    notes: 'Python is a small language and a large standard library, and beginners stall at the same place: the move from scripts to functions. Types and control flow let you write something that runs, collections give it shape, and functions let it be reused and tested, which is the entire difference between homework and engineering. Objects and the standard library are what you learn once the function boundary is natural.',
  },
  {
    course: 'learning-how-to-learn',
    slug: 'learning-how-to-learn-methods',
    title: 'Six methods, one memory',
    eyebrow: 'Coverage',
    alt: 'Six learning methods as cards, with active recall as the focal card',
    desc: 'Six methods: how the brain encodes, practice and mindset, active recall, spaced repetition, memory systems, and focus.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'How memory works', sub: 'encoding, consolidation, retrieval', tag: 'MECHANISM' },
      { name: 'Practice + mindset', sub: 'effort beats talent signals', tag: 'METHOD 1' },
      { name: 'Active recall', sub: 'retrieve before you reread', tag: 'METHOD 2', kind: 'focal' },
      { name: 'Spaced repetition', sub: 'review at the edge of forgetting', tag: 'METHOD 3' },
      { name: 'Memory systems', sub: 'mnemonics and palaces', tag: 'METHOD 4' },
      { name: 'Focus + interleaving', sub: 'Pomodoro, mixing problem types', tag: 'METHOD 5' },
    ],
    caption: 'Active recall is focal: it is the only method that tests the memory you are trying to build.',
    legend: [
      { kind: 'focal', text: 'THE ONE THAT COMPOUNDS' },
      { kind: 'backend', text: 'SUPPORTING METHOD' },
    ],
    notes: 'The course is one mechanism and five methods. The mechanism is that memory is built by retrieving, not by reading, and every method either sets up a retrieval or schedules one. Practice and mindset decide how much effort you will spend, spaced repetition decides when to spend it, memory systems make the first retrieval easier, and focus decides whether the retrieval happens at all. Active recall is focal because rereading feels productive and changes nothing.',
  },
  {
    course: 'learning-how-to-learn-practical',
    slug: 'learning-how-to-learn-practical-day',
    title: 'One day, run properly',
    eyebrow: 'Cycle',
    alt: 'A five-step daily learning cycle with a repeat arrow from adjust back to plan',
    desc: 'A five-step day: plan, deep work, recall, review, and adjust, with the cycle repeating.',
    kind: 'cycle',
    gap: 44,
    minW: 156,
    nodeH: 96,
    returnLabel: 'NEXT DAY',
    nodes: [
      { name: 'Plan', sub: 'three targets, not ten', kind: 'input', tag: 'STEP 1' },
      { name: 'Deep work', sub: 'one block, no inputs', kind: 'backend', tag: 'STEP 2' },
      { name: 'Recall', sub: 'close notes, answer', kind: 'focal', tag: 'STEP 3' },
      { name: 'Review', sub: 'what failed, and why', kind: 'backend', tag: 'STEP 4' },
      { name: 'Adjust', sub: 'tomorrow pays for today', kind: 'backend', tag: 'STEP 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE STEP THAT MAKES IT LEARNING' },
      { kind: 'backend', text: 'DAILY STEP' },
    ],
    notes: 'The practical course is a day you can actually run. Plan three targets rather than ten, work one uninterrupted block, close the notes and answer from memory, review what failed and why, and adjust tomorrow. The recall step is focal because it is the only one that tells you whether the day worked; without it the plan, the deep work, and the review are all guesses about your own head.',
  },
  {
    course: 'loop-engineering',
    slug: 'loop-engineering-cycle',
    title: 'The loop an agent runs',
    eyebrow: 'Cycle',
    alt: 'A five-step agent loop: goal, plan, act, observe, adjust, repeating',
    desc: 'A five-step loop: goal, plan, act, observe, and adjust, with the cycle repeating after each observation.',
    kind: 'cycle',
    gap: 44,
    minW: 156,
    nodeH: 96,
    returnLabel: 'NEXT TURN',
    nodes: [
      { name: 'Goal', sub: 'what done looks like', kind: 'input', tag: 'STEP 1' },
      { name: 'Plan', sub: 'the next smallest action', kind: 'backend', tag: 'STEP 2' },
      { name: 'Act', sub: 'call a tool, change state', kind: 'backend', tag: 'STEP 3' },
      { name: 'Observe', sub: 'read the real result', kind: 'focal', tag: 'STEP 4' },
      { name: 'Adjust', sub: 'keep, retry, or stop', kind: 'backend', tag: 'STEP 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE AGENTS FAIL' },
      { kind: 'backend', text: 'LOOP STEP' },
    ],
    notes: 'An agent is this loop and almost nothing else. It states the goal, plans the smallest next action, acts through a tool, observes the real result rather than the hoped-for one, and adjusts by continuing, retrying, or stopping. Observation is focal because that is where agents fail: a loop that never reads the tool output will repeat the same action forever, and a loop with no stop condition will spend money until someone notices.',
  },
  {
    course: 'gate-cs-preparation',
    slug: 'gate-cs-paper-map',
    title: 'The paper, section by section',
    eyebrow: 'Section map',
    alt: 'Seven stacked GATE CS sections from general aptitude down to operating systems, DBMS and networks',
    desc: 'Seven sections: general aptitude, engineering mathematics, digital logic and architecture, programming and data structures, algorithms, theory and compilers, and the systems trio.',
    kind: 'stack',
    bands: [
      { tag: 'S1', name: 'Aptitude', sub: 'numerical, verbal, reasoning' },
      { tag: 'S2', name: 'Engineering maths', sub: 'calculus, algebra, probability' },
      { tag: 'S3', name: 'Digital logic + COA', sub: 'gates, pipelining, memory' },
      { tag: 'S4', name: 'Programming + DS', sub: 'C, arrays, trees, graphs' },
      { tag: 'S5', name: 'Algorithms', sub: 'complexity, DP, greedy', kind: 'focal' },
      { tag: 'S6', name: 'Theory + compilers', sub: 'automata, parsing, codegen' },
      { tag: 'S7', name: 'OS, DBMS, networks', sub: 'processes, SQL, TCP/IP' },
    ],
    legend: [
      { kind: 'focal', text: 'THE HIGHEST-RETURN SECTION' },
      { kind: 'backend', text: 'PAPER SECTION' },
    ],
    notes: 'GATE CS is seven sections and one paper, and the sections are not equal in return. Aptitude and engineering maths are the cheapest marks per hour because they repeat every year, digital logic and architecture reward precision, programming and data structures carry the most questions, theory and compilers are the most formulaic, and the systems trio is where most candidates lose the boundary cases. Algorithms is focal because a single insight there decides three or four questions at once, and because the same complexity argument is asked again in the interview.',
  },
  {
    course: 'government-exams',
    slug: 'government-exams-funnel',
    title: 'One exam, four gates',
    eyebrow: 'Selection funnel',
    alt: 'Five stages from the notification through prelims, mains and interview to the final merit list',
    desc: 'Five stages: notification, prelims, mains with professional knowledge, interview, and the final merit list.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'Notification', sub: 'one cycle a year', kind: 'input', tag: 'GATE 1' },
      { name: 'Prelims', sub: 'reasoning, English, quant', kind: 'backend', tag: 'GATE 2' },
      { name: 'Mains', sub: 'professional knowledge', kind: 'focal', tag: 'GATE 3' },
      { name: 'Interview', sub: '20 marks of the total', kind: 'backend', tag: 'GATE 4' },
      { name: 'Merit', sub: 'mains 80 + interview 20', kind: 'store', tag: 'RESULT' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE IT IS WON' },
      { kind: 'backend', text: 'GATE' },
      { kind: 'store', text: 'OUTCOME' },
    ],
    notes: 'Every government IT officer exam is this funnel with different labels. The notification opens one cycle, prelims is a qualifying screen that only needs a cutoff, mains carries the professional-knowledge paper, the interview adds a small weight, and the merit list combines the last two. Mains is focal because the prelims cutoff is low and the interview is small: the professional-knowledge paper is the only stage where a candidate can build a lead, and it is the only stage that asks about the subject the course actually teaches.',
  },
  {
    course: 'government-pyqs',
    slug: 'government-pyqs-library',
    title: 'Fifteen papers, four families',
    eyebrow: 'Coverage',
    alt: 'Six cards covering IBPS, NIC, SBI and RBI papers, pattern drift, and an error log',
    desc: 'Six cards: IBPS SO papers, NIC Scientist papers, SBI PO papers, RBI Grade B papers, pattern drift, and the error log.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'IBPS SO IT', sub: 'six papers, 2019 to 2024', tag: 'FAMILY 1' },
      { name: 'NIC Scientist', sub: 'three papers, CS fundamentals', tag: 'FAMILY 2' },
      { name: 'SBI PO', sub: 'three papers, prelims pattern', tag: 'FAMILY 3' },
      { name: 'RBI Grade B', sub: 'two papers, phase one', tag: 'FAMILY 4' },
      { name: 'Pattern drift', sub: 'same topic, new wording', tag: 'WATCH FOR' },
      { name: 'Error log', sub: 'why you lost the mark', tag: 'THE POINT', kind: 'focal' },
    ],
    caption: 'Papers are not practice volume. They are a list of the ways you lose marks.',
    legend: [
      { kind: 'focal', text: 'THE ONLY PART THAT TRANSFERS' },
      { kind: 'backend', text: 'PAPER FAMILY' },
    ],
    notes: 'Fifteen solved papers across four exam families, and their value is not the questions. The IBPS and SBI sets show how the same syllabus is worded differently, the NIC papers show the depth a scientist post expects, and the RBI papers show the hardest version of the reasoning section. Pattern drift is the reason to read papers from several years rather than one. The error log is focal because a paper you score and file away teaches nothing: the marks only move when each wrong answer is tagged with a cause and the cause is drilled.',
  },
  {
    course: 'mock-tests',
    slug: 'mock-tests-loop',
    title: 'A mock is a loop, not a score',
    eyebrow: 'Cycle',
    alt: 'A five-step mock cycle: attempt, time it, score, analyse, fix, repeating before the next mock',
    desc: 'Five steps: attempt the paper, time it, score it, analyse each error, and fix one weak topic before the next mock.',
    kind: 'cycle',
    gap: 40,
    minW: 152,
    nodeH: 96,
    returnLabel: 'NEXT MOCK',
    nodes: [
      { name: 'Attempt', sub: 'full paper, no pauses', kind: 'input', tag: 'STEP 1' },
      { name: 'Time it', sub: 'clock per section', kind: 'backend', tag: 'STEP 2' },
      { name: 'Score', sub: 'raw marks, by section', kind: 'backend', tag: 'STEP 3' },
      { name: 'Analyse', sub: 'each error, tagged', kind: 'focal', tag: 'STEP 4' },
      { name: 'Fix', sub: 'one weak topic', kind: 'backend', tag: 'STEP 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE SCORE MOVES' },
      { kind: 'backend', text: 'MOCK STEP' },
    ],
    notes: 'A mock test is five steps and only one of them is the paper. Attempt it without pauses so the clock means something, time each section separately, score by section rather than in total, tag every error by cause, and fix exactly one weak topic before the next mock. Analysis is focal because the score is a symptom: the same 45 can hide a strong reasoning section and a collapsed quant section, and only the tagged errors tell you which one to drill. Fixing one topic per cycle is deliberate, because a list of ten fixes is a list of none.',
  },
  {
    course: 'quantitative-aptitude',
    slug: 'quantitative-aptitude-map',
    title: 'Six chapters, one skill',
    eyebrow: 'Coverage',
    alt: 'Six quantitative aptitude areas as cards, with arithmetic foundation as the focal card',
    desc: 'Six areas: arithmetic foundation, advanced arithmetic, data interpretation, number series, quadratic equations, and permutation with probability.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Arithmetic base', sub: 'percent, ratio, averages', tag: 'CHAPTER 1', kind: 'focal' },
      { name: 'Advanced arithmetic', sub: 'time-work, speed, interest', tag: 'CHAPTER 2' },
      { name: 'Data interpretation', sub: 'tables, charts, caselets', tag: 'CHAPTER 3' },
      { name: 'Number series', sub: 'pattern spotting under time', tag: 'CHAPTER 4' },
      { name: 'Quadratic + simplification', sub: 'the thirty-second marks', tag: 'CHAPTER 5' },
      { name: 'P and C, probability', sub: 'the only genuinely new maths', tag: 'CHAPTER 6' },
    ],
    caption: 'Everything after chapter one is chapter one wearing a costume.',
    legend: [
      { kind: 'focal', text: 'THE BASE EVERYTHING REUSES' },
      { kind: 'backend', text: 'TOPIC' },
    ],
    notes: 'Quantitative aptitude looks like six topics and is really one. Percent, ratio, and average are the arithmetic base; time-work, speed, and interest are that base rearranged; data interpretation is that base applied to a table; series and simplification are the same numbers asked for speed rather than depth; and only permutation with probability adds a genuinely new idea. The arithmetic base is focal because a candidate who owns percent and ratio can reconstruct most of the paper under pressure, while a candidate who memorised shortcuts without it freezes when the wording changes.',
  },
  {
    course: 'reasoning-ability',
    slug: 'reasoning-ability-map',
    title: 'Six ways the paper hides a rule',
    eyebrow: 'Coverage',
    alt: 'Six reasoning topics as cards, with puzzles as the focal card',
    desc: 'Six topics: puzzles, seating arrangements, syllogism and coding, inequalities and data sufficiency, blood relations and direction, and input-output.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Puzzles', sub: 'the largest block of marks', tag: 'TOPIC 1', kind: 'focal' },
      { name: 'Seating', sub: 'linear, circular, floor', tag: 'TOPIC 2' },
      { name: 'Syllogism + coding', sub: 'rules first, letter shifts after', tag: 'TOPIC 3' },
      { name: 'Inequalities', sub: 'compare, then decide', tag: 'TOPIC 4' },
      { name: 'Blood relations', sub: 'draw it, never hold it', tag: 'TOPIC 5' },
      { name: 'Input-output', sub: 'step rules and deduction', tag: 'TOPIC 6' },
    ],
    caption: 'Every topic here is one rule applied consistently. The paper tests the consistency.',
    legend: [
      { kind: 'focal', text: 'THE SECTION THAT DECIDES CUTOFFS' },
      { kind: 'backend', text: 'TOPIC' },
    ],
    notes: 'Reasoning is six topics and one habit: write the rule down before solving. Puzzles carry the most marks and the most time, seating arrangements are the same constraint problem in a different shape, syllogism and coding are rule application with no arithmetic, inequalities and data sufficiency are about what can be concluded rather than what is true, and blood relations and input-output punish anyone who tries to hold the state in their head. Puzzles are focal because a single five-question set can decide the cutoff, and because the discipline of fixing a rule and testing it against every clue is what the other five topics also require.',
  },
  {
    course: 'general-aptitude',
    slug: 'general-aptitude-map',
    title: 'Six sections, one paper',
    eyebrow: 'Coverage',
    alt: 'Six general aptitude sections as cards, with verbal ability as the focal card',
    desc: 'Six sections: quantitative aptitude, logical reasoning, verbal ability, data interpretation, non-verbal reasoning, and advanced reasoning.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Quantitative', sub: 'arithmetic, speed, accuracy', tag: 'SECTION 1' },
      { name: 'Logical reasoning', sub: 'puzzles, series, syllogism', tag: 'SECTION 2' },
      { name: 'Verbal ability', sub: 'reading, grammar, cloze', tag: 'SECTION 3', kind: 'focal' },
      { name: 'Data interpretation', sub: 'the same arithmetic, in a table', tag: 'SECTION 4' },
      { name: 'Non-verbal', sub: 'series, mirror, paper folds', tag: 'SECTION 5' },
      { name: 'Advanced reasoning', sub: 'input-output, critical thinking', tag: 'SECTION 6' },
    ],
    caption: 'Verbal is focal because it is the section candidates practise least and lose most often.',
    legend: [
      { kind: 'focal', text: 'THE QUIET CUTOFF' },
      { kind: 'backend', text: 'SECTION' },
    ],
    notes: 'General aptitude is the paper inside every other paper: quantitative, reasoning, verbal, data interpretation, non-verbal, and advanced reasoning. The quantitative and reasoning sections get the practice because they feel trainable, data interpretation is arithmetic with a table attached, and non-verbal is a small fixed set of figure rules. Verbal ability is focal because it is the section candidates assume they already have, so it is never drilled, and a slow reading speed quietly costs marks across every other section as well.',
  },
  {
    course: 'general-awareness',
    slug: 'general-awareness-map',
    title: 'Eight sources, one section',
    eyebrow: 'Coverage',
    alt: 'Eight general awareness areas as cards in two rows, with current affairs as the focal card',
    desc: 'Eight areas: polity, geography, history, economy, science, current affairs, sports and awards, and static general knowledge.',
    kind: 'grid',
    cols: 4,
    cardW: 200,
    cards: [
      { name: 'Indian polity', sub: 'constitution, articles, amendments', tag: 'STATIC 1' },
      { name: 'Indian geography', sub: 'rivers, climate, resources', tag: 'STATIC 2' },
      { name: 'Indian history', sub: 'ancient, medieval, freedom', tag: 'STATIC 3' },
      { name: 'Indian economy', sub: 'budget, banking, schemes', tag: 'STATIC 4' },
      { name: 'General science', sub: 'physics, chemistry, biology', tag: 'STATIC 5' },
      { name: 'Current affairs', sub: '2024 recap plus the 2025-26 cycle', tag: 'MOVING', kind: 'focal' },
      { name: 'Sports + awards', sub: 'tournaments, honours, winners', tag: 'STATIC 6' },
      { name: 'Static GK', sub: 'firsts, books, days, capitals', tag: 'STATIC 7' },
    ],
    caption: 'Static GK is a fixed list. Current affairs is the only part that expires, so it is the part to review weekly.',
    legend: [
      { kind: 'focal', text: 'THE PART THAT EXPIRES' },
      { kind: 'backend', text: 'SOURCE' },
    ],
    notes: 'General awareness is eight sources feeding one section. Polity, geography, history, economy, science, sports, and static GK are finite lists that can be revised to near-zero error, and current affairs is the only moving part. Current affairs is focal because it carries the largest share of questions in the banking papers, it is the only area where last month beats last year, and it is the only area where a weekly review is worth more than a long reading session before the exam.',
  },
  {
    course: 'english-language',
    slug: 'english-language-layers',
    title: 'Five layers of English',
    eyebrow: 'Layer stack',
    alt: 'Five stacked layers: reading at the base, then grammar, vocabulary, verbal ability and writing',
    desc: 'Five layers: reading comprehension at the base, grammar, vocabulary, verbal ability, and writing at the top.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Writing', sub: 'essays, letters, precis' },
      { tag: 'L4', name: 'Verbal ability', sub: 'error spotting, cloze, jumbles' },
      { tag: 'L3', name: 'Vocabulary', sub: 'roots, collocations, usage' },
      { tag: 'L2', name: 'Grammar', sub: 'tense, agreement, articles' },
      { tag: 'L1', name: 'Reading', sub: 'the layer every other one feeds', kind: 'focal' },
    ],
    legend: [
      { kind: 'focal', text: 'THE BASE LAYER' },
      { kind: 'backend', text: 'SKILL LAYER' },
    ],
    notes: 'English is five layers, and the exam tests them in that order of dependence. Reading is the base: every grammar rule and every vocabulary item is eventually checked inside a passage, and a slow reader runs out of time before the questions get hard. Grammar and vocabulary are the tools, verbal ability is the same tools applied to short passages and jumbled sentences, and writing is the only layer that produces something. Reading is focal because it is the one layer that improves every other score without being drilled directly.',
  },
  {
    course: 'hindi-language',
    slug: 'hindi-language-layers',
    title: 'Five layers of Hindi',
    eyebrow: 'Layer stack',
    alt: 'Five stacked layers: comprehension at the base, then grammar, vocabulary, translation and writing',
    desc: 'Five layers: comprehension at the base, grammar, vocabulary, translation, and writing at the top.',
    kind: 'stack',
    bands: [
      { tag: 'L5', name: 'Writing', sub: 'nibandh, patra, summary' },
      { tag: 'L4', name: 'Translation', sub: 'English to Hindi, register' },
      { tag: 'L3', name: 'Vocabulary', sub: 'tatsam, tadbhav, muhavare' },
      { tag: 'L2', name: 'Grammar', sub: 'sandhi, samas, ling, vachan' },
      { tag: 'L1', name: 'Comprehension', sub: 'the layer every other one feeds', kind: 'focal' },
    ],
    legend: [
      { kind: 'focal', text: 'THE BASE LAYER' },
      { kind: 'backend', text: 'SKILL LAYER' },
    ],
    notes: 'The Hindi paper is built the same way as the English one, and it is usually prepared as if it were not. Comprehension is the base, grammar supplies the rules that comprehension quietly uses, vocabulary covers the four word classes the paper asks about, translation is the layer where register and official vocabulary matter, and writing is the only productive section. Comprehension is focal because a candidate who reads Hindi slowly cannot finish a paper whose marks are mostly passage-based, and because grammar and vocabulary questions are easier once the passage habit exists.',
  },
  {
    course: 'banking-financial-awareness',
    slug: 'banking-financial-awareness-chain',
    title: 'One rate, five chapters',
    eyebrow: 'Causal chain',
    alt: 'Five links from RBI policy through banks, markets and government to the terminology asked in the paper',
    desc: 'Five links: RBI policy, the banking system, financial markets, government borrowing, and the terminology the paper asks for.',
    kind: 'flow',
    perRow: 5,
    gap: 40,
    minW: 152,
    nodeH: 96,
    nodes: [
      { name: 'RBI policy', sub: 'repo, CRR, SLR', kind: 'focal', tag: 'LINK 1' },
      { name: 'Banks', sub: 'transmit the rate', kind: 'backend', tag: 'LINK 2' },
      { name: 'Markets', sub: 'bonds, yields, FX', kind: 'backend', tag: 'LINK 3' },
      { name: 'Government', sub: 'borrowing and budget', kind: 'backend', tag: 'LINK 4' },
      { name: 'Terminology', sub: 'the words in the paper', kind: 'store', tag: 'LINK 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE EVERY CHAIN STARTS' },
      { kind: 'backend', text: 'LINK' },
      { kind: 'store', text: 'VOCABULARY' },
    ],
    notes: 'Banking awareness is not a list of facts; it is one chain. The RBI sets the repo rate and the reserve ratios, banks pass the change into deposit and lending rates, markets reprice bonds and the rupee, the government decides how much it will borrow, and the exam asks for the name of each step. RBI policy is focal because almost every current-affairs question in this section is a question about a rate or a ratio that the RBI changed, and because the other four chapters are consequences of that one decision.',
  },
  {
    course: 'banking-technology',
    slug: 'banking-technology-stack',
    title: 'Four layers under a payment',
    eyebrow: 'Stack',
    alt: 'Four links: core banking, digital payments, security controls, and fintech on top',
    desc: 'Four links: the core banking system, digital payment rails, security controls, and the fintech layer built on top.',
    kind: 'flow',
    perRow: 4,
    gap: 48,
    minW: 190,
    nodeH: 96,
    nodes: [
      { name: 'Core banking', sub: 'the ledger of record', kind: 'input', tag: 'LAYER 1' },
      { name: 'Payments', sub: 'UPI, NEFT, cards, IMPS', kind: 'focal', tag: 'LAYER 2' },
      { name: 'Security', sub: 'fraud, tokens, audit', kind: 'security', tag: 'LAYER 3' },
      { name: 'Fintech', sub: 'what is built on top', kind: 'store', tag: 'LAYER 4' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE RISK SITS' },
      { kind: 'security', text: 'CONTROL' },
      { kind: 'store', text: 'NEW LAYER' },
    ],
    notes: 'Banking technology is four layers and one direction of dependency. Core banking is the ledger that must never be wrong, payments are the rails that move money against it, security is the set of controls that decide whether a transaction is allowed, and fintech is everything built on top of those three. Payments is focal because it is where the exam questions concentrate and where the risk lives: every new rail adds speed, and every increase in speed is paid for with a control that has to be designed somewhere else.',
  },
  {
    course: 'data-analysis-interpretation',
    slug: 'data-analysis-interpretation-method',
    title: 'One data set, five moves',
    eyebrow: 'Method',
    alt: 'A five-step data interpretation method: question, locate, compute, check, answer, repeating per set',
    desc: 'Five moves: read the question, locate the row, compute once, check units, and pick the answer, repeated for each set.',
    kind: 'cycle',
    gap: 40,
    minW: 152,
    nodeH: 96,
    returnLabel: 'NEXT SET',
    nodes: [
      { name: 'Question', sub: 'before the data', kind: 'input', tag: 'MOVE 1' },
      { name: 'Locate', sub: 'row, year, column', kind: 'backend', tag: 'MOVE 2' },
      { name: 'Compute', sub: 'one operation', kind: 'backend', tag: 'MOVE 3' },
      { name: 'Check', sub: 'units, base, sign', kind: 'focal', tag: 'MOVE 4' },
      { name: 'Answer', sub: 'the matching option', kind: 'store', tag: 'MOVE 5' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE MARKS LEAK' },
      { kind: 'backend', text: 'MOVE' },
    ],
    notes: 'Data interpretation is five moves, and the first one is not arithmetic. Read the question before the chart so you know which number you are looking for, locate it in the right row and year, do exactly one operation, check the unit and the base, and only then pick an option. Check is focal because most wrong answers in this section are correct arithmetic on the wrong number: a percentage read as a percentage point, a crore read as a lakh, a rise read as a fall.',
  },
  {
    course: 'marketing-aptitude',
    slug: 'marketing-aptitude-chain',
    title: 'From the 4 Ps to a bank branch',
    eyebrow: 'Chain',
    alt: 'Four links: marketing concepts, sales and distribution, brand and digital, banking marketing',
    desc: 'Four links: marketing concepts, sales and distribution, brand and digital reach, and banking marketing.',
    kind: 'flow',
    perRow: 4,
    gap: 48,
    minW: 190,
    nodeH: 96,
    nodes: [
      { name: 'Concepts', sub: 'the 4 Ps and the mix', kind: 'input', tag: 'STEP 1' },
      { name: 'Sales', sub: 'channels and distribution', kind: 'backend', tag: 'STEP 2' },
      { name: 'Brand', sub: 'positioning, digital reach', kind: 'backend', tag: 'STEP 3' },
      { name: 'Banking', sub: 'selling a loan, not a soap', kind: 'focal', tag: 'STEP 4' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE PAPER ASKS' },
      { kind: 'backend', text: 'STEP' },
    ],
    notes: 'Marketing aptitude runs from the general to the specific. The 4 Ps give the vocabulary, sales and distribution explain how a product reaches a buyer, branding and digital explain why one buyer chooses it, and banking marketing applies all three to a loan or a deposit. Banking marketing is focal because the exam is a banking exam: a candidate who can name the 4 Ps but cannot say why a branch pushes a recurring deposit has learned the textbook and not the subject.',
  },
  {
    course: 'professional-knowledge',
    slug: 'professional-knowledge-syllabus',
    title: 'Ten subjects, one paper',
    eyebrow: 'Syllabus',
    alt: 'Ten stacked subjects from DBMS and networks through OS, data structures, OOPS, software engineering, web, cloud, security and architecture',
    desc: 'Ten subjects: DBMS, networks, operating systems, data structures, OOPS, software engineering, web technologies, cloud, information security, and computer architecture.',
    kind: 'stack',
    bands: [
      { tag: 'S10', name: 'Architecture', sub: 'pipelines, memory, IO' },
      { tag: 'S9', name: 'Information security', sub: 'CIA, ciphers, attacks' },
      { tag: 'S8', name: 'Cloud', sub: 'IaaS, PaaS, deployment' },
      { tag: 'S7', name: 'Web technologies', sub: 'HTML, HTTP, sessions' },
      { tag: 'S6', name: 'Software engineering', sub: 'SDLC, testing, models' },
      { tag: 'S5', name: 'OOPS', sub: 'classes, inheritance, polymorphism' },
      { tag: 'S4', name: 'Data structures', sub: 'arrays, trees, graphs' },
      { tag: 'S3', name: 'Operating systems', sub: 'processes, memory, scheduling' },
      { tag: 'S2', name: 'Networks', sub: 'TCP/IP, subnetting, DNS' },
      { tag: 'S1', name: 'DBMS', sub: 'normalisation, SQL, transactions', kind: 'focal' },
    ],
    legend: [
      { kind: 'focal', text: 'THE MOST RELIABLE MARKS' },
      { kind: 'backend', text: 'SUBJECT' },
    ],
    notes: 'The professional-knowledge paper is ten subjects and sixty marks, and they are not equally safe. Networks and DBMS reward precise rules, operating systems rewards the same reasoning as computer architecture, data structures and OOPS are the language the interview uses, and software engineering, web, cloud, and security are the sections candidates leave until the last week. DBMS is focal because normalisation, SQL, and transactions are asked in almost every paper, the answers are unambiguous, and the same material is examined again in the interview.',
  },
  {
    course: 'speed-drills',
    slug: 'speed-drills-clock',
    title: 'Five drills, one clock',
    eyebrow: 'Coverage',
    alt: 'Six cards: five drill types and the clock as the focal card',
    desc: 'Six cards: quantitative arithmetic, advanced quantitative, reasoning, logical reasoning, verbal ability, and the clock.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'Quant arithmetic', sub: 'percent, ratio, speed', tag: 'DRILL 1' },
      { name: 'Quant advanced', sub: 'DI, series, P and C', tag: 'DRILL 2' },
      { name: 'Reasoning', sub: 'puzzles, seating', tag: 'DRILL 3' },
      { name: 'Logical reasoning', sub: 'syllogism, inequalities', tag: 'DRILL 4' },
      { name: 'Verbal ability', sub: 'cloze, error spotting', tag: 'DRILL 5' },
      { name: 'The clock', sub: 'accuracy in 45 seconds', tag: 'THE POINT', kind: 'focal' },
    ],
    caption: 'A drill is not a new topic. It is a topic you can already do, against a clock.',
    legend: [
      { kind: 'focal', text: 'WHAT IS ACTUALLY BEING TRAINED' },
      { kind: 'backend', text: 'DRILL TYPE' },
    ],
    notes: 'Speed drills are five sets of questions and one variable. Arithmetic and advanced arithmetic train the quant reflexes, reasoning and logical reasoning train the rule-writing habit, verbal trains the reading reflex, and the clock is what all five are measured against. The clock is focal because the exam is not a test of whether a question can be solved but of whether it can be solved in the time it is worth: a correct answer that took four minutes has already cost two other marks.',
  },
  {
    course: 'bhagavad-gita',
    slug: 'bhagavad-gita-arc',
    title: 'The arc of the dialogue',
    eyebrow: 'Narrative',
    alt: 'Six stages of the Gita: the crisis, the self, the paths, devotion, the vision, and freedom',
    desc: 'Six stages: the crisis in chapter one, the self in chapter two, the paths in chapters three to six, devotion in seven to twelve, the vision in eleven, and freedom in thirteen to eighteen.',
    kind: 'flow',
    perRow: 3,
    gap: 56,
    nodeH: 92,
    nodes: [
      { name: 'Crisis', sub: 'ch 1, Arjuna refuses', kind: 'input', tag: 'STAGE 1' },
      { name: 'The self', sub: 'ch 2, what does not die', kind: 'backend', tag: 'STAGE 2' },
      { name: 'The paths', sub: 'ch 3-6, karma, jnana, dhyana', kind: 'focal', tag: 'STAGE 3' },
      { name: 'Devotion', sub: 'ch 7-12, the personal', kind: 'backend', tag: 'STAGE 4' },
      { name: 'The vision', sub: 'ch 11, the universal form', kind: 'backend', tag: 'STAGE 5' },
      { name: 'Freedom', sub: 'ch 13-18, field and surrender', kind: 'store', tag: 'STAGE 6' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE ANSWER IS BUILT' },
      { kind: 'backend', text: 'STAGE' },
      { kind: 'store', text: 'RESOLUTION' },
    ],
    notes: 'The Gita is one conversation with a shape. Arjuna collapses in chapter one, chapter two answers with the self that the body does not exhaust, chapters three to six turn that answer into three ways of living, chapters seven to twelve make it personal, chapter eleven shows the whole form at once, and the last chapters return Arjuna to the field. The paths are focal because everything before them is the question and everything after is the same answer seen from further away.',
  },
  {
    course: 'geeta-darshan',
    slug: 'geeta-darshan-paths',
    title: 'Four paths, one question',
    eyebrow: 'Philosophy',
    alt: 'Six cards: the crisis, karma, jnana, dhyana, bhakti and the vision, with jnana as focal',
    desc: 'Six cards: the crisis, karma yoga, jnana yoga, dhyana yoga, bhakti yoga, and the vision.',
    kind: 'grid',
    cols: 3,
    cards: [
      { name: 'The crisis', sub: 'ch 1, the question is asked', tag: 'START' },
      { name: 'Karma', sub: 'act without claiming the fruit', tag: 'PATH 1' },
      { name: 'Jnana', sub: 'know the self that acts', tag: 'PATH 2', kind: 'focal' },
      { name: 'Dhyana', sub: 'train the attention', tag: 'PATH 3' },
      { name: 'Bhakti', sub: 'love as a method', tag: 'PATH 4' },
      { name: 'The vision', sub: 'ch 11, the whole appears', tag: 'END' },
    ],
    caption: 'Darshan means seeing. Jnana is focal because every other path is an argument about what the seer is.',
    legend: [
      { kind: 'focal', text: 'WHERE THE PHILOSOPHY SITS' },
      { kind: 'backend', text: 'PATH' },
    ],
    notes: 'This course reads the Gita as philosophy rather than as narrative, so the four paths are the structure and the story is the frame. Karma answers what to do, jnana answers who is doing it, dhyana answers how to steady the mind that keeps asking, and bhakti answers what to love when the answer cannot be argued. Jnana is focal because the other three paths assume a self and this one interrogates it, which is why the text keeps returning to it whenever Arjuna asks a question the practical answers cannot settle.',
  },
  {
    course: 'coding-problems',
    slug: 'coding-problems-families',
    title: 'Nine families of problem',
    eyebrow: 'Coverage',
    alt: 'Nine problem families as cards, with arrays as the focal card',
    desc: 'Nine families: arrays, strings, linked lists, stacks and queues, trees, graphs, dynamic programming, greedy, and backtracking.',
    kind: 'grid',
    cols: 3,
    cardH: 104,
    cards: [
      { name: 'Arrays', sub: 'two pointers, prefix sums', tag: 'FAMILY 1', kind: 'focal' },
      { name: 'Strings', sub: 'sliding window, palindromes', tag: 'FAMILY 2' },
      { name: 'Linked lists', sub: 'pointer surgery, fast and slow', tag: 'FAMILY 3' },
      { name: 'Stacks + queues', sub: 'monotonic, BFS frontier', tag: 'FAMILY 4' },
      { name: 'Trees', sub: 'traversals, recursion shape', tag: 'FAMILY 5' },
      { name: 'Graphs', sub: 'BFS, DFS, topological order', tag: 'FAMILY 6' },
      { name: 'DP', sub: 'state, transition, base case', tag: 'FAMILY 7' },
      { name: 'Greedy', sub: 'the exchange argument', tag: 'FAMILY 8' },
      { name: 'Backtracking', sub: 'choose, explore, unchoose', tag: 'FAMILY 9' },
    ],
    legend: [
      { kind: 'focal', text: 'THE SUBSTRATE OF THE REST' },
      { kind: 'backend', text: 'PROBLEM FAMILY' },
    ],
    notes: 'Nine families cover almost every interview question, and they are not independent. Arrays are the substrate: strings are arrays of characters, stacks and queues are arrays with a discipline, trees and graphs are arrays of relationships, and dynamic programming and backtracking are both recursion over a structure you already know. Arrays are focal because the two-pointer and prefix-sum reflexes are reused inside the other eight, and because a candidate who is slow on arrays runs out of time before reaching the question that was actually being tested.',
  },
  {
    course: 'digital-marketing',
    slug: 'digital-marketing-path',
    title: 'Twelve steps to a launch',
    eyebrow: 'Path',
    alt: 'Twelve marketing steps from foundations through research, offer, message, channels, content, ads, email, funnel, sales and launch to the capstone',
    desc: 'Twelve steps: foundations, research, offer, message, channels, content and SEO, paid ads, email and CRM, funnel and CRO, sales, launch, and the capstone.',
    kind: 'flow',
    perRow: 4,
    gap: 40,
    nodeH: 88,
    nodes: [
      { name: 'Foundations', sub: 'market, offer, audience', kind: 'input', tag: 'STEP 1' },
      { name: 'Research', sub: 'interviews, positioning', kind: 'backend', tag: 'STEP 2' },
      { name: 'Offer', sub: 'pricing and promise', kind: 'backend', tag: 'STEP 3' },
      { name: 'Message', sub: 'brand voice, proof', kind: 'backend', tag: 'STEP 4' },
      { name: 'Channels', sub: 'where the buyer is', kind: 'backend', tag: 'STEP 5' },
      { name: 'Content + SEO', sub: 'the compounding engine', kind: 'backend', tag: 'STEP 6' },
      { name: 'Paid ads', sub: 'unit economics', kind: 'focal', tag: 'STEP 7' },
      { name: 'Email + CRM', sub: 'lifecycle, retention', kind: 'backend', tag: 'STEP 8' },
      { name: 'Funnel + CRO', sub: 'measure, then fix', kind: 'backend', tag: 'STEP 9' },
      { name: 'Sales', sub: 'the conversation', kind: 'backend', tag: 'STEP 10' },
      { name: 'Launch', sub: 'go to market', kind: 'backend', tag: 'STEP 11' },
      { name: 'Capstone', sub: 'one real business', kind: 'store', tag: 'STEP 12' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE MARKETING BECOMES A NUMBER' },
      { kind: 'backend', text: 'STEP' },
      { kind: 'store', text: 'OUTPUT' },
    ],
    notes: 'The course is twelve steps because marketing is a sequence, not a bag of tactics. Foundations and research decide who and why, the offer and the message decide what is promised, channels and content decide where it is seen, paid ads, email, and funnel work decide whether the promise pays for itself, and sales and launch are where the whole thing meets a buyer. Paid ads is focal because it is the first step that is measured in money rather than in taste: cost per acquisition against lifetime value is the argument that turns a marketing opinion into a business decision.',
  },
  {
    course: 'learning-course',
    slug: 'learning-course-loop',
    title: 'One AI learning session',
    eyebrow: 'Cycle',
    alt: 'A five-step loop: setup, session, recall, verify, adjust, repeating before the next session',
    desc: 'Five steps: set up the tools, run a session on one topic, recall without notes, verify every claim, and adjust the next session.',
    kind: 'cycle',
    gap: 40,
    minW: 152,
    nodeH: 96,
    returnLabel: 'NEXT SESSION',
    chapter: '01_AI_Setup/First_AI_Learning_Session.md',
    nodes: [
      { name: 'Setup', sub: 'tools and accounts', kind: 'input', tag: 'STEP 1' },
      { name: 'Session', sub: 'one real topic', kind: 'backend', tag: 'STEP 2' },
      { name: 'Recall', sub: 'close the notes', kind: 'backend', tag: 'STEP 3' },
      { name: 'Verify', sub: 'check every claim', kind: 'focal', tag: 'STEP 4' },
      { name: 'Adjust', sub: 'next session', kind: 'backend', tag: 'STEP 5' },
    ],
    legend: [
      { kind: 'focal', text: 'THE GUARD ON THE WHOLE LOOP' },
      { kind: 'backend', text: 'SESSION STEP' },
    ],
    notes: 'Learning with AI is five steps and one guard. Set the tools up once, run a session on a single real topic, close the notes and recall what you think you learned, verify every claim the model made, and adjust what the next session should cover. Verification is focal because a model states a wrong fact in exactly the same tone as a right one, and recall without verification builds a false memory faster than reading ever could: you rehearse the error and make it fluent.',
  },
  {
    course: 'vigyan-bhairav-tantra',
    slug: 'vigyan-bhairav-doors',
    title: 'One hundred and twelve methods, five doors',
    eyebrow: 'Families',
    alt: 'A tree from the 112 methods to five families: breath, sound, gaze, witness and body',
    desc: 'The 112 methods grouped into five doors: breath, sound, gaze, witness, and body.',
    kind: 'tree',
    root: { name: 'Vigyan Bhairav', sub: '112 methods, one question' },
    children: [
      { name: 'Breath', sub: 'shwas, the gap between two breaths', kind: 'focal' },
      { name: 'Sound', sub: 'nad, inner and outer' },
      { name: 'Gaze', sub: 'drishya, let the object dissolve' },
      { name: 'Witness', sub: 'sakshi, watch the states' },
      { name: 'Body', sub: 'sharir, sensation as a door' },
    ],
    legend: [
      { kind: 'focal', text: 'WHERE THE COURSE STARTS' },
      { kind: 'backend', text: 'FAMILY OF METHODS' },
    ],
    notes: 'The Vigyan Bhairav Tantra is 112 techniques and one question: where is awareness when it is not fixed on an object. The techniques are not 112 separate practices; they are five doors with many handles. Breath is the first door because it is the only one available at every moment and the only one that keeps moving on its own, so attention can be placed on it without inventing anything. Sound, gaze, witness, and body are the other four, and the course reads Osho commentary on each before comparing the old methods with modern science.',
  },
];

/* ------------------------------------------------------------------- main -- */

const NOT_CHAPTER = /^(index|readme|visual-notes|template|plan|certificate|\d+-index)\.mdx?$/i;

/** Prefer a real chapter (`ch01-`, `01-`) over an archive or a certificate page. */
const chapterRank = (file) => (/^(ch|chapter)[-_ ]?\d|^\d{2}/i.test(basename(file)) ? 0 : 1);

function walkChapters(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (e.name === 'visual' || e.name === 'node_modules' || e.name.startsWith('.')) continue;
      walkChapters(join(dir, e.name), out);
    } else if (e.name.endsWith('.md') && !NOT_CHAPTER.test(e.name)) {
      out.push(join(dir, e.name));
    }
  }
  return out;
}

/**
 * The app lists chapters, not READMEs, so a diagram that only lives in
 * visual-notes.md never reaches the phone. Put the image at the top of chapter
 * one as well, once, and leave the chapter alone on later runs.
 */
function injectIntoFirstChapter(spec, dir) {
  if (spec.chapter) {
    // A course with several books inside it needs an explicit target.
    const named = join(dir, spec.chapter);
    if (!existsSync(named)) {
      console.error(`skip ${spec.course}: no chapter at ${spec.chapter}`);
      return null;
    }
    return placeImage(spec, dir, named);
  }
  const chapters = walkChapters(dir).sort(
    (a, b) => chapterRank(a) - chapterRank(b) || a.localeCompare(b),
  );
  if (!chapters.length) {
    // Index-only course: the landing page is the only place the image can go.
    const index = ['index.md', 'index.mdx', 'README.md']
      .map((name) => join(dir, name))
      .find((file) => existsSync(file));
    if (!index) return null;
    chapters.push(index);
  }
  const file = chapters[0];
  return placeImage(spec, dir, file);
}

/** Put the image at the top of a chapter, once. */
function placeImage(spec, dir, file) {
  let text = readFileSync(file, 'utf8');
  if (text.includes(`/img/visual/${spec.slug}.svg`)) return file.slice(dir.length + 1);
  const block = `\n> The whole course in one diagram - full notes on the visual notes page.\n\n![${spec.alt}](/img/visual/${spec.slug}.svg)\n\n`;
  const h1 = /^#[^\n]*\n/m.exec(text);
  text = h1 ? `${text.slice(0, h1.index)}${h1[0]}${block}${text.slice(h1.index + h1[0].length)}` : `${block}${text}`;
  writeFileSync(file, text, 'utf8');
  return file.slice(dir.length + 1);
}

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith('--only='))?.split('=')[1];
const list = args.includes('--list');

if (list) {
  SPECS.forEach((s) => console.log(`${s.course}  ${s.slug}  ${s.kind}`));
  process.exit(0);
}

const selected = only ? SPECS.filter((s) => s.course === only || s.slug === only) : SPECS;
if (!selected.length) {
  console.error(`no spec matches "${only}"`);
  process.exit(1);
}

let written = 0;
for (const spec of selected) {
  const dir = join(COURSES, spec.course);
  if (!existsSync(dir)) {
    console.error(`skip ${spec.course}: no such course directory`);
    continue;
  }
  const visual = join(dir, 'visual');
  mkdirSync(visual, { recursive: true });
  const { svg, html } = render(spec);
  writeFileSync(join(visual, `${spec.slug}.svg`), svg, 'utf8');
  writeFileSync(join(visual, `${spec.slug}.html`), html, 'utf8');
  writeFileSync(join(dir, 'visual-notes.md'), notesPage(spec), 'utf8');

  // Deploy tree: the page with generated frontmatter, and the SVG the page links to.
  const siteCourse = join(SITE, 'docs', 'courses', spec.course);
  mkdirSync(siteCourse, { recursive: true });
  writeFileSync(join(siteCourse, 'visual-notes.md'), siteNotesPage(spec), 'utf8');
  const siteImg = join(SITE, 'static', 'img', 'visual');
  mkdirSync(siteImg, { recursive: true });
  writeFileSync(join(siteImg, `${spec.slug}.svg`), svg, 'utf8');

  written += 1;
  const chapter = injectIntoFirstChapter(spec, dir);
  console.log(`wrote ${spec.course}/visual/${spec.slug}.{svg,html} + visual-notes.md (docs + site)${chapter ? `, image in ${chapter}` : ''}`);
}

console.log(`\n${written} diagram(s) written from ${SPECS.length} spec(s).`);
