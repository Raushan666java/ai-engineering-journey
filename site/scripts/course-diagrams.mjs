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
import { dirname, join, resolve } from 'node:path';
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
    const w = Math.max(spec.minW ?? 150, snap(textW(n.name, 14) + 40));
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

/** Root on the left, branches on the right, orthogonal elbows with fan attach. */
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
  // Fan attach points on the root's right edge. Each route gets its own spine,
  // 36px apart, so no two verticals share a stroke.
  const N = kids.length;
  kids.forEach((k, i) => {
    const ay = root.y + (root.h * (i + 1)) / (N + 1);
    const midX = root.x + root.w + (i + 1) * 36;
    out.push(elbow([[root.x + root.w, ay], [midX, ay], [midX, k.y + k.h / 2], [k.x - 6, k.y + k.h / 2]], i === 0 ? 'accent' : 'default'));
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

const LAYOUTS = { stack: layoutStack, flow: layoutFlow, tree: layoutTree, gantt: layoutGantt, grid: layoutGrid };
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
  'bsnl-set-2027': 'BSNL SET (Telecom) 2027',
  'interview-preparation': 'Interview Preparation',
  'job-preparation': 'Job Preparation',
  'modern-ai-engineering': 'Modern AI Engineering',
  'network-cloud-ai-2027': 'Network, Cloud and AI Infrastructure 2027',
  'placement-preparation': 'Placement Preparation',
  'system-design': 'System Design',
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
];

/* ------------------------------------------------------------------- main -- */

const NOT_CHAPTER = /^(index|readme|visual-notes|template|plan)\.mdx?$/i;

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
  const chapters = walkChapters(dir).sort((a, b) => a.localeCompare(b));
  if (!chapters.length) return null;
  const file = chapters[0];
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
