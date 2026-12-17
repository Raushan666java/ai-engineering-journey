import { createHash } from 'node:crypto';

// These generated inserts sometimes land inside another sample, even inside
// a string literal. Match their exact implementation and leave fences alone.
const digest = (s) => createHash('sha256').update(s).digest('hex');
export function removeDemoInserts(text) {
  return text
    .replace(
      /^\/\/ [^\n]+\n\/\/ [^\n]+ implementation\n\n(interface Task \{ id: string; name: string; status: string; data: unknown \}[\s\S]{1,1600}?^export \{ Processor, Task \})\n/gm,
      (all, code) => {
        const core = code.replace(
          /^  await proc\.add\(\{ id: '1', name: '[^'\n]+', data: \{ topic: '[^'\n]+' \} \}\)$/m,
          '',
        );
        return digest(core) === '87ded26e68ac4f34fdd06aeda22b8ced68883deb1452be9d750602b8e26aaae4'
          ? ''
          : all;
      },
    )
    .replace(
      /^\/\/ [^\n]+ - additional TS implementations\n\n(interface CacheEntry [\s\S]{1,2000}?)async function demo\(\): Promise<void> \{\n  const cache = new Cache\(5000\)\n  cache\.set\('key1', '[^'\n]+ demo'\)\n  const log = new Logger\(\)\n  log\.info\('Cache demo started', \{ course: '[^'\n]+', chapter: '[^'\n]+' \}\)\n  const v = cache\.get\("key1"\)\n  console\.log\('Cached:', v\)\n  console\.log\('Hash:', computeHash\('[^'\n]+'\)\)\n\}\ndemo\(\)\nexport \{ Cache, Logger, computeHash, CacheEntry \}\n/gm,
      (all, core) =>
        digest(core) === '1fb87239d0baa233c7e729e43d00f525817762d002be8fb0edc7a4d36b1ffa1c' ? '' : all,
    );
}

// Generate the app edition without modifying the canonical lesson or code samples.
export function trimAppendix(body) {
  const pos = body.search(
    /^## True\/False\n\n1\. \*\*True or False:\*\* .*builds directly on the fundamentals/m,
  );
  if (pos < 0) return body;
  const tail = body.slice(pos);
  if (
    !tail.includes('Minimal production scaffold') ||
    !tail.includes('## Output Questions') ||
    !tail.includes('## Limitations') ||
    !tail.includes('## Evaluation Metrics')
  )
    return body;
  const boilerplate = new Set(
    'True/False|Fill in the Blank|Scenario Questions|Output Questions|Difficulty Level|Tips & Tricks|Memory Tricks|Further Reading|Related Topics|FAQs|Important Notes|Historical Context|Security Considerations|ML Intuition|Analogies|Flashcards|Research References|Open-Source Tools|Debugging Guide|Mock Interview Section|Optimized Implementation|Evaluation Metrics|Real-World Examples|Next Topic|Limitations'.split(
      '|',
    ),
  );
  return (
    body.slice(0, pos) +
    tail
      .split(/(?=^## )/m)
      .filter((section) => !boilerplate.has(section.split('\n')[0].slice(3).trim()))
      .join('')
  );
}

function plain(s) {
  return s
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/<\/?(?:b|span|i|em|strong|p)\b[^>]*>/gi, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/^\s*["']|["']\s*$/g, '')
    .trim();
}

// Keep directed edges and their labels in reading order. Never guess a missing edge.
export function readDiagram(_, diagram) {
  const rows = diagram
    .trim()
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => s && !/^(?:%%|style |classDef |linkStyle |class |direction |end$)/.test(s));
  const kind = rows.shift() || '';
  const names = new Map(),
    edges = [];
  const node = (raw) => {
    const m = /^([\w.-]+)\s*(?:[\[({]+(.+?)[\])}]+)?(?:\s*:::\w+)?;?$/.exec(raw.trim());
    if (!m) return '';
    if (m[2]) names.set(m[1], plain(m[2]));
    return m[1];
  };
  if (/^(flowchart|graph|stateDiagram)/i.test(kind)) {
    for (let line of rows) {
      line = line.replace(/--\s+([^<>|]+?)\s+-->/g, '-->|$1|');
      const parts = line.split(/\s*(<-->|-->|-\.->|==>|---)\s*/);
      let from = node(parts[0]);
      for (let i = 1; i < parts.length; i += 2) {
        const label = /^\|([^|]+)\|\s*/.exec(parts[i + 1]);
        const to = node(parts[i + 1].slice(label?.[0].length || 0));
        if (from && to) edges.push([from, to, label?.[1], parts[i]]);
        from = to;
      }
    }
  } else if (kind.startsWith('sequenceDiagram')) {
    for (const line of rows) {
      const a = /^(?:participant|actor) (\w+) as (.*)/.exec(line);
      if (a) names.set(a[1], plain(a[2]));
      const e = /^([\w.-]+?)\s*--?>>?[+-]?\s*([\w.-]+)\s*:\s*(.+)/.exec(line);
      if (e) edges.push([e[1], e[2], e[3]]);
    }
  }
  if (kind === 'mindmap') {
    const depth = new Map();
    return (
      '**Concept map**\n\n' +
      diagram
        .trim()
        .split('\n')
        .slice(1)
        .map((line) => {
          const i = line.search(/\S/);
          if (i < 0 || line.trim().startsWith('%%')) return '';
          for (const key of depth.keys()) if (key >= i) depth.delete(key);
          const parent = [...depth.values()].at(-1);
          const name = plain(line.trim().replace(/^(?:root)?\(+|\)+$/g, ''));
          depth.set(i, name);
          return '- ' + (parent ? parent + ' → ' : '') + name;
        })
        .filter(Boolean)
        .join('\n')
    );
  }
  if (edges.length) {
    const lines = edges.map(([a, b, label, arrow]) => {
      const symbol = arrow === '<-->' ? '↔' : arrow === '---' ? '—' : '→';
      return (
        '- ' +
        (names.get(a) || a) +
        ' ' +
        symbol +
        ' ' +
        (names.get(b) || b) +
        (label ? ' · ' + plain(label) : '')
      );
    });
    return (
      '**' +
      (kind.startsWith('sequence') ? 'Message sequence' : 'Diagram connections') +
      '**\n\n' +
      lines.join('\n')
    );
  }
  // Unsupported diagram types retain their original labels and syntax for reference.
  return '\x60\x60\x60text\n' + diagram.trim() + '\n\x60\x60\x60';
}

export function supplementQuiz(body, questions) {
  if (!questions.some((q) => !q.answer)) return questions;
  const block = body.split(/^#{1,3}\s*(?:chapter\s+)?quiz\b/im)[1]?.split(/^##? /m)[0] || '';
  const keys = new Map();
  function add(num, key, why = '') {
    const index = Number(num) - 1;
    const prev = keys.get(index);
    if (prev && prev.key !== key) keys.set(index, { key: null });
    else if (!prev || why.length > prev.why.length) keys.set(index, { key, why });
  }
  for (const line of block.split('\n')) {
    for (const match of line.matchAll(/\bQ(\d+)→([A-D])\b/g)) add(match[1], match[2]);
    const row = /^\|\s*Q?(\d+)\s*\|\s*\**([A-D])\**\s*\|\s*([^|]*)/.exec(line);
    if (row) add(row[1], row[2], row[3]);
    if (/^\s*\d+[.)]\s*[A-D]\s*,\s*\d+[.)]/.test(line)) {
      for (const pair of line.matchAll(/(\d+)[.)]\s*([A-D])\b/g)) add(pair[1], pair[2]);
    }
  }
  const summary = block.split(/^### Answers\s*$/im)[1] || '';
  for (const m of summary.matchAll(/^(\d+)\.\s+\*\*([A-D])[.)][^\n]*?\*\*\s*[—-]?\s*(.*)$/gm))
    add(m[1], m[2], m[3]);
  for (const part of block.split(/^(?=\**Q?\d+\.\**\s)/m)) {
    const a = /^\**Q?(\d+)\.\**\s+/.exec(part);
    const m =
      /<summary>\s*\**Answer\**\s*<\/summary>\s*\**([A-D])[.)]\**\s*([^<\n]*)/i.exec(part) ||
      /<summary>Answer:\s*([A-D])<\/summary>\s*([^<\n]*)/i.exec(part) ||
      /^\s*-\s+\*\*([A-D])\*\*\s*$/m.exec(part);
    if (a && m) {
      // One source quiz can include code exercises the mobile extractor skips.
      // Match the stem, never the original ordinal, for per-question solutions.
      const stem = part.slice(a[0].length).split('\n')[0].replace(/\*\*/g, '').trim();
      const idx = questions.findIndex((q) => q.q === stem);
      if (idx < 0 || questions.some((q, i) => i !== idx && q.q === stem)) continue;
      const n = idx + 1;
      add(n, m[1].toUpperCase(), m[2] || '');
      const opts = part.replace(/<details>[\s\S]*?<\/details>/gi, '').replace(/ {2,}(?=[BCD]\) )/g, '\n');
      const values = Array.from(
        opts.matchAll(/^\s*(?:- )?([A-D])\) (.+)$/gm),
        (x) => x[1] + ') ' + x[2].trim(),
      );
      if (keys.get(n - 1)?.key && ['AB', 'ABCD'].includes(values.map((o) => o[0]).join('')))
        keys.get(n - 1).options = values;
    }
  }
  return questions.map((q, i) => {
    if (q.answer) return q;
    const entry = keys.get(i);
    if (!entry?.key || !(entry.options || q.options).some((o) => o[0] === entry.key)) return q;
    const out = { ...q, options: entry.options || q.options, answer: entry.key };
    const why = plain(entry.why).replace(/\*\*/g, '').trim();
    if (why.length > 20) out.explanation = why;
    return out;
  });
}

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function review(md, title) {
  md = md.replace(/^## [^\n]+\n\s*(?=## )/gm, '');
  const sections = md
    .replace(/^\x60\x60\x60[^\n]*\n[\s\S]*?^\x60\x60\x60.*$/gm, '')
    .split(/^#{2,4} +/m)
    .slice(1);
  const choices = [];
  for (const section of sections) {
    const [raw, ...lines] = section.split('\n');
    const label = plain(raw.replace(/[*\x60]/g, '').replace(/^\d+(?:\.\d+)*[.)]?\s+/, ''));
    if (
      label.length < 4 ||
      label.length > 84 ||
      /[<>{}|]|quiz|exercises|checklist|references|^answers?|objectives|prerequisites|^introduction$|^overview$|revision|assessment|summary|interview questions|^chapter\b|^practice|table of contents/i.test(
        label,
      )
    )
      continue;
    const text = lines
      .join('\n')
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .find(
        (s) =>
          s.length >= 65 &&
          s.length <= 360 &&
          /^[\p{L}*]/u.test(s) &&
          !/[<>|{}$]|\]\(|\n[-*#]|^(\*\*)?(question|answer|example|note|after this|this chapter|in this chapter|exercise|what |why |how |you will|Q\d|diagram )/i.test(
            s,
          ) &&
          /[.!।]$/.test(s),
      );
    if (text) choices.push([label, plain(text.replace(/\*\*|\x60/g, '').replace(/\s+/g, ' '))]);
  }
  const distinct = choices.filter(([label], i) => choices.findIndex((x) => x[0] === label) === i);
  const chosen = [
    ...new Set([distinct[0], distinct[Math.floor(distinct.length / 2)], distinct.at(-1)]),
  ].filter(Boolean);
  if (!chosen.length) {
    const topics = sections
      .map((s) =>
        s
          .split('\n')[0]
          .replace(/[*\x60]/g, '')
          .trim(),
      )
      .filter(
        (t) =>
          t.length >= 4 &&
          t.length <= 80 &&
          !/[<>|{}$#]|answer|solution|references|^Q\d|^Question \d|next chapter/i.test(t),
      );
    if (/mock-tests|speed-drills|mock test|speed drills/i.test(title))
      return (
        md +
        '\n\n## Check your attempt\n\nBefore reading the key, mark each answer as certain or guessed. Count guessed answers separately even when correct. For each miss, write the first wrong step and solve again without a timer. Compare accuracy on attempted questions with the share of the paper completed.'
      );
    return (
      md +
      '\n\n## Practice from memory\n\n' +
      (topics.length >= 2
        ? 'Which of these ideas could you explain to a friend? Try the one you’re least sure of first.\n\n' +
          [...new Set(topics)]
            .slice(0, 4)
            .map((t) => '- ' + t)
            .join('\n')
        : 'How would you explain **' +
          title +
          '** to a classmate who missed the lesson? Give them an example they can check.')
    );
  }
  return (
    md +
    '\n\n## Recall without notes\n\n' +
    chosen
      .map(
        ([label, text]) =>
          '<details><summary>' + esc(label) + '</summary>\n\n<p>' + esc(text) + '</p>\n\n</details>',
      )
      .join('\n\n')
  );
}
