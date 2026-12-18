import fs from 'node:fs';
import { correctMock } from './gate-reader.mjs';
const walkthroughs = JSON.parse(
  fs.readFileSync(new URL('./core-walkthroughs.json', import.meta.url), 'utf8'),
);
const lessons = JSON.parse(fs.readFileSync(new URL('./course-lessons.json', import.meta.url), 'utf8'));
const practice = JSON.parse(fs.readFileSync(new URL('./learning-practice.json', import.meta.url), 'utf8'));
const studyClaims = JSON.parse(fs.readFileSync(new URL('./study-claims.json', import.meta.url), 'utf8'));
const maps = JSON.parse(fs.readFileSync(new URL('./reader-maps.json', import.meta.url), 'utf8'));

// Only reflow overview tables with known headings. Keep data tables and code intact.
function phoneOverview(text) {
  return (
    text
      // A few generated roadmaps interrupted the header and its divider.
      .replace(
        /^(## Chapter at a Glance\n+\| Aspect \| Details \|)\n+(## Chapter Roadmap\n+\*\*Diagram connections\*\*\n+(?:- [^\n]+\n)+)(\|[-|]+\|\n(?:\|[^\n]+\|\n)+)/gm,
        '$1\n$3\n$2\n',
      )
      .replace(
        /^(## (?:What you’ll practice|Chapter at a Glance|Learning Outcomes|Learning Goals))\n+((?:\|[^\n]+\|[ \t]*(?:\n|$))+)/gm,
        (whole, heading, table) => {
          const [header, divider, ...rows] = table
            .trim()
            .split('\n')
            .map((line) =>
              line
                .trim()
                .slice(1, -1)
                .replace(/\x60[^\x60]*\x60|\$[^$]*\$|\\\||\|, >, >>/g, (span) =>
                  span.replaceAll('|', '\u0000'),
                )
                .split('|')
                .map((cell) => cell.replaceAll('\u0000', '|').trim()),
            );
          const allRows = [header, divider, ...rows];
          if (
            heading === '## Chapter at a Glance' &&
            allRows.every((r) => r?.length === 3 && /^\d+\.\d+$/.test(r[0]))
          )
            return (
              heading +
              '\n\n' +
              allRows
                .map(([section, topic, detail]) => '**' + section + ' · ' + topic + '**\n\n' + detail)
                .join('\n\n') +
              '\n\n'
            );
          if (
            heading === '## What you’ll practice' &&
            allRows.every((r) => r?.length === 2 && /^LO\d+$/.test(r[0]))
          )
            return heading + '\n\n' + allRows.map((r) => '- ' + r[1]).join('\n') + '\n\n';
          if (header.join('|') === 'Topic|Key Insight|Practical Takeaway') {
            for (const row of rows) {
              if (row.length !== 2 || !row[0].includes(' → ')) continue;
              const [topic, ...insight] = row[0].split(' → ');
              row.splice(0, 1, topic, insight.join(' → '));
            }
          }
          if (
            heading === '## Chapter at a Glance' &&
            rows.length &&
            divider.every((x) => /^:?-+:?$/.test(x)) &&
            (header[0] === 'Section' || header[3] === 'Interview Weight') &&
            rows.every((r) => r.length === header.length && r[0])
          ) {
            const sections = rows.map(([key, ...cells]) => {
              const name = key.replace(/\*\*/g, '');
              const numeric = /^\d+(?:\.\d+)*\.?$/.test(name);
              const title = numeric ? name + ' · ' + cells[0] : name;
              const rest = cells.map((v, i) =>
                !v || (numeric && !i) ? '' : header.length === 2 ? v : header[i + 1] + ' — ' + v,
              );
              return ['**' + title + '**', ...rest].filter(Boolean).join('\n\n');
            });
            return heading + '\n\n' + sections.join('\n\n') + '\n\n';
          }
          if (
            !rows.length ||
            !divider.every((cell) => /^:?-+:?$/.test(cell)) ||
            ![2, 3].includes(header.length) ||
            rows.some((r) => r.length !== header.length || r.some((cell) => !cell || /<br|\\$/.test(cell)))
          )
            return whole;
          const objectives = /^(?:Objective|LO#?|#|S\.?No\.?)$/i.test(header[0]) && header.length === 2;
          if (!objectives && !/^(Topic|Aspect|Concept|Feature|Area)$/i.test(header[0])) return whole;
          const items = rows.map(([name, description, application]) => {
            const key = name.replace(/\*\*/g, '');
            if (objectives && /^(?:LO[- ]?)?\d+[.)]?$/i.test(key)) return '- ' + description;
            return (
              '**' +
              key +
              '**\n\n' +
              description +
              (application ? '\n\n' + header[2] + ' — ' + application : '')
            );
          });
          return (
            heading + '\n\n' + items.join(items.every((s) => s.startsWith('- ')) ? '\n' : '\n\n') + '\n\n'
          );
        },
      )
      .replace(
        /^### True\/False\n\n\*\*T\/F 1\*\*: This topic is fundamental to AI engineering\.[^#\x60]{1,1400}### Fill in the Blank\n[^#\x60]{1,500}### Scenario Questions\n[^#\x60]{1,500}### Output Questions\n\n\*\*Output 1\*\*: What is the time complexity of the main algorithm discussed in this chapter\?\n+/gm,
        '',
      )
  );
}
const openings = JSON.parse(fs.readFileSync(new URL('./course-openings.json', import.meta.url), 'utf8'));

// A named lesson keeps its opening when the catalogue is sorted or expanded.
const entryIds = JSON.parse(fs.readFileSync(new URL('./opening-lessons.json', import.meta.url), 'utf8'));

function removeFiller(md) {
  md = md
    .replace(/<details class="tp-qa-card"[^>]*>(?:(?!<\/details>)[\s\S])*?<\/details>/g, (card) =>
      /Sample interview question \d+ about/.test(card) &&
      card.includes('This is a detailed answer to interview question')
        ? ''
        : card,
    )
    .replace(
      /^\*\*Q\d+:\*\* Which of the following best describes a key concept from this chapter\?\n(?:- [A-D]\) Option [A-D] description\n){4}\s*<details><summary>Answer<\/summary>Refer to the chapter content for the correct answer\.<\/details>/gm,
      '',
    )
    .replace(/^## Interview Q&A\s*(?=^## |(?![\s\S]))/gm, '');
  // Match repeated scaffolding by its contents, never by a heading alone.
  return md
    .replace(/^## Learning Objectives$/gm, '## What you’ll practice')
    .split(/(?=^## )/m)
    .map((part) => {
      if (
        /^## Placement Section\s/.test(part) &&
        part.includes('Describe a production bug caused by misunderstanding') &&
        part.includes('Keep resume bullets under 15 words') &&
        part.includes('### Interview Day Checklist')
      ) {
        return part
          .split(/(?=^### )/m)
          .filter(
            (x) =>
              !/^#{2,3} (Placement Section|Top 10 Interview Questions|Resume Tips|Interview Day Checklist)\s/.test(
                x,
              ),
          )
          .join('');
      }
      if (
        /^## True\/False\s/.test(part) &&
        part.includes('The concepts in this chapter are only used in interviews.') &&
        part.includes('What is the time complexity of the main algorithm discussed in this chapter?') &&
        !part.includes('\x60\x60\x60') &&
        part.length < 2200
      )
        return '';
      if (
        /^## Common Mistakes\s/.test(part) &&
        part.includes('Not practicing enough problems to build pattern recognition') &&
        part.trim().split('\n').length <= 8
      )
        return '';
      return part;
    })
    .join('')
    .replace(
      /^- - Core principle: Understand the fundamental concepts thoroughly\r?\n- - Implementation pattern: Practice with real code examples\r?\n- - Complexity: Know the time and space complexity\r?\n- - Application: Know when to use this in production systems\r?\n- - Interview: Frequently asked in technical interviews\r?\n- - Edge cases: Consider common failure scenarios\r?\n- - Related concepts: Connect to broader system design[ \t]*$/gm,
      '',
    )
    .replace(
      /^> \*\*(?:One-Sentence Takeaway|Pro Tip|Warning|Remember):\*\* (?:Theory is the foundation \? master it|Master this concept(?: thoroughly)? \? it |Avoid (?:over-engineering|premature optimization)\. Start simple|Always articulate trade-offs clearly \?|Trade-offs are the heart of system design\.|A common mistake is over-engineering\.)[^\n]*$/gm,
      '',
    )
    .replace(
      /^## (?:Revision Notes|Common Mistakes|Key Terminology|Placement Section)\s*(?=^## |(?![\s\S]))/gm,
      '',
    );
}

// Leave examples, quoted material, markup, questions and answer choices intact.
function editProse(line) {
  if (!/^[A-Z]/.test(line) || /[<>{}\x60]|\?|\$\$|^(?:[A-Z][).]|Q\d|Answer|Question|Example)/.test(line))
    return line;
  return line
    .replace(
      /^(?:By the end of this chapter|After (?:completing|reading) this chapter),? you will be able to:\s*$/i,
      '',
    )
    .replace(
      /^(?:It is important to note that |It is worth noting that |It should be noted that |In order to |In other words, in order to )([a-z])/,
      (whole, letter) => (/in order to/i.test(whole) ? 'To ' + letter : letter.toUpperCase()),
    )
    .replace(
      /^In this chapter, (?:we will|we'll) (?:explore|cover|examine) ([^.]{8,110})\.$/,
      'We’ll look at $1.',
    )
    .replace(/\bin order to\b/g, 'to')
    .replace(/\bdue to the fact that\b/g, 'because')
    .replace(/\bin the event that\b/g, 'if')
    .replace(/\bat this point in time\b/g, 'now')
    .replace(/\bhas the ability to\b/g, 'can')
    .replace(/\bis responsible for (?:the )?management of\b/g, 'manages')
    .replace(/\b(?:is|are) utilized to\b/g, (m) => (m.startsWith('is') ? 'is used to' : 'are used to'));
}

const prompts = JSON.parse(fs.readFileSync(new URL('./chapter-prompts.json', import.meta.url), 'utf8'));

const labs = JSON.parse(fs.readFileSync(new URL('./placement-labs.json', import.meta.url), 'utf8'));

function replacePlacementProject(part, id) {
  if (!id.startsWith('ai-engineering-placement--')) return part;
  const lab = labs[id.split('--').pop()];
  if (!lab) return part;
  const [title, task, solution, followUp] = lab;
  const activity = ['## ' + title, task, '**Check your work**', solution, '**Try again** ' + followUp].join(
    '\n\n',
  );
  const updated = part.replace(
    /^## Capstone Project Link\n+\*\*Project\*\*: Apply [^\n]+\n\*\*Goal\*\*: Build a small application that demonstrates understanding of core principles\n\*\*Duration\*\*: 2-4 hours\n\*\*Outcome\*\*: Working implementation with documentation/m,
    activity,
  );
  if (updated === part) return part;
  // Some source chapters append the same tools, metrics and flashcards to the project.
  const footer = updated.slice(updated.indexOf(activity) + activity.length);
  const headings = footer.match(/^## .+$/gm) ?? [];
  if (
    footer.trimStart().startsWith('## Flashcards\n\n**Card 1**: What is the core concept of') &&
    footer.trimEnd().endsWith('about when NOT to use a particular technique.') &&
    headings
      .filter((h) => !['## Optimized Implementation', '## Training Workflow'].includes(h))
      .join('|') ===
      '## Flashcards|## Research References|## Open-Source Tools|## Debugging Guide|## Mock Interview Section|## Evaluation Metrics|## Real-World Examples|## Next Topic|## Limitations'
  )
    return updated.slice(0, -footer.length) + '\n';
  return updated;
}

// Split prose at sentence boundaries while keeping inline spans together.
const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
function readingBreaks(text) {
  return text
    .split(/(\n{2,})/)
    .map((p) => {
      if (p.length <= 600) return p;
      if (/^\*\*(?:Q)?\d+[.)]/.test(p) && p.split('\n').every((l) => /^\*\*(?:Q)?\d+[.)]/.test(l)))
        return p.replaceAll('\n', '\n\n');
      if (
        /^After completing this chapter,[^\n]+able to: /i.test(p) &&
        !p.includes('\n') &&
        p.split('; ').length >= 3
      )
        return p.replace(/able to: /i, 'able to:\n\n- ').replaceAll('; ', '\n- ');
      const plain = p.replace(/\x60[^\x60\n]*\x60/g, 'code');
      if (
        !/^\*{0,2}["“]?(?:\p{L}|\d+\. )/u.test(p) ||
        /<\/?[a-zA-Z]+[ >]|[{}]|\u2500|^\s*[-+#>0-9|]|\n[ \t]/m.test(plain)
      )
        return p;
      const sentences = Array.from(segmenter.segment(p), (s) => s.segment);
      const chunks = [];
      let current = sentences.shift();
      for (const sentence of sentences) {
        if (
          current.length >= 155 &&
          current.length + sentence.length > 380 &&
          !/(?:e\.g|i\.e|Dr|Mr|Ms|Prof|Fig|vs)\.\s*$/i.test(current) &&
          !/^(?:\d+[.)]|[#+*>-] )/.test(sentence) &&
          ['**', '*', '\x60', '$', '"'].every((token) => current.split(token).length % 2 === 1) &&
          !/\[[^\]]*$/.test(current)
        ) {
          chunks.push(current.trimEnd());
          current = sentence;
        } else current += sentence;
      }
      return chunks.length ? [...chunks, current].join('\n\n') : p;
    })
    .join('');
}

export function editLesson(md, id) {
  md = correctMock(md, id);
  if (id === 'database-management-systems--02-er-model') {
    md = md.replace(/^(\*\*(?:Q\d+:|\d+\. |Problem Scenario:))/gm, '\n$1');
  }
  const course = id.split('--')[0];
  const first = entryIds[course] === id && openings[course];
  if (practice[id]) {
    const { title, a, b, edges, question, answer, practice: task } = practice[id];
    return [
      '> **' + (first ? first[0] : prompts[id]) + '**',
      ...(first ? [...first.slice(1), '---'] : []),
      '## ' + title,
      a,
      b,
      '**Diagram connections**',
      edges.map((edge) => '- ' + edge).join('\n'),
      '## Check your prediction',
      '<details><summary>' + question + '</summary>\n\n<p>' + answer + '</p>\n\n</details>',
      '## Try it on your own',
      task,
    ].join('\n\n');
  }
  if (id === 'laravel--18-automation-patterns') {
    md = md.replace(
      /^\| Topic \| Key Insight \| Practical Takeaway \|\n\|[-|]+\|\n(?:\| . \| . \| . \|\n){18}/m,
      '**Events and listeners**\n\nAn order confirmation can trigger a receipt without making checkout wait for email delivery.\n\n' +
        '**Queues and retries**\n\nPass the order ID to a worker. Use a stable delivery key so a retry can be recognized by the mail provider.\n\n' +
        '**Scheduling and monitoring**\n\nRecord each run and alert on repeated failures. Check the delivery record before retrying a reminder.\n',
    );
  }
  // An extra closing fence splits TypeScript listings just before the
  // second example. Keep both examples inside the original listing.
  if (course === 'theory-of-computation' || course === 'general-aptitude') {
    md = md.replace(
      /^(\x60{3}typescript\n(?:(?!^\x60{3})[\s\S])*)^\x60{3}\n+^(\/\/ -{8,}\n(?:(?!^\x60{3})[\s\S])*)^\x60{3}\n+((?:\/\/ Chapter \d+ - quantitative-aptitude implementation[^\n]*\n(?:(?!^\x60{3})[\s\S])*)?)^\x60{3}(?=\n+## Summary)/gm,
      '$1\n$2\n$3\x60\x60\x60',
    );
  }
  const pieces = md.split(/(^[ \t]*\x60{3,}[^\n]*\n[\s\S]*?^[ \t]*\x60{3,}[ \t]*$)/gm);
  let inside = false;
  const result = pieces
    .map((part, i) => {
      if (i % 2) return part;
      const unescaped =
        course === 'data-analysis-interpretation'
          ? part.replace(/^\*\*Q\d+\.\*\* [^\n]*\\n\\n[^\n]*/gm, (line) => line.replaceAll('\\n', '\n'))
          : part;
      const cleaned = replacePlacementProject(phoneOverview(removeFiller(unescaped)), id);
      let protectedText = inside;
      const prose = cleaned
        .split(/(<details\b[^>]*>|<\/details>)/)
        .map((chunk) => {
          if (chunk.startsWith('<details')) protectedText = true;
          if (chunk === '</details>') protectedText = false;
          return protectedText ? chunk : readingBreaks(chunk);
        })
        .join('');
      return prose
        .split('\n')
        .map((line) => {
          if (/<details\b/.test(line)) inside = true;
          const out = inside ? line : editProse(line);
          if (/<\/details>/.test(line)) inside = false;
          return out;
        })
        .join('\n');
    })
    .join('');
  // The learning course also prints study plans in unlabelled text blocks.
  // Match only reviewed, complete lines, retaining their original indentation.
  const edited =
    course === 'learning-course'
      ? result
          .split('\n')
          .map((line) => {
            const key = line.trim();
            return Object.hasOwn(studyClaims, key) ? line.replace(key, studyClaims[key]) : line;
          })
          .join('\n')
      : result;
  const main = edited
    .replace(/^(?:[ \t]*<!--(?: improved | Clear Language:[^\n]*)-->[ \t]*\n)+/, '')
    .trimStart()
    .replace(/^# [^\n]+\n+/, '')
    .replace(/^> The whole course in one diagram - full notes on the visual notes page\.\n+/m, '')
    .replace(/^> \*\*Previous:\*\* [^\n|]+\| \*\*Next:\*\*[^\n]+\n+/m, '')
    .replace(/^> \*\*Next:\*\*[^\n]+\n+/m, '');
  const map = maps[id];
  const clean = map
    ? [
        '## ' + map.title,
        '**Diagram connections**',
        map.edges.map((edge) => '- ' + edge).join('\n'),
        main,
      ].join('\n\n')
    : main;
  if (first) {
    const [prompt, example, reason] = first;
    const [heading, walkthrough, takeaway] = lessons[course];
    return [
      '> **' + prompt + '**',
      example,
      reason,
      '## ' + heading,
      walkthrough,
      takeaway,
      '---',
      clean,
    ].join('\n\n');
  }
  const [question, tip] = prompts[id]?.split('\n\n') ?? [];
  if (!question) return clean;
  if (walkthroughs[id]) {
    const { title, a, b, edges } = walkthroughs[id];
    return [
      '> **' + question + '**',
      tip,
      '## ' + title,
      a,
      b,
      '**Diagram connections**',
      edges.map((edge) => '- ' + edge).join('\n'),
      '---',
      clean,
    ]
      .filter(Boolean)
      .join('\n\n');
  }
  return '> **' + question + '**\n\n' + (tip ? tip + '\n\n' : '') + clean;
}
