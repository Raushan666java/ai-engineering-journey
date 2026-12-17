import fs from 'node:fs';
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

export function editLesson(md, id) {
  const course = id.split('--')[0];
  const pieces = md.split(/(^[ \t]*\x60{3,}[^\n]*\n[\s\S]*?^[ \t]*\x60{3,}[ \t]*$)/gm);
  let inside = false;
  const result = pieces
    .map((part, i) => {
      if (i % 2) return part;
      const cleaned = removeFiller(part);
      return cleaned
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
  const clean = result
    .replace(/^(?:[ \t]*<!--(?: improved | Clear Language:[^\n]*)-->[ \t]*\n)+/, '')
    .trimStart()
    .replace(/^# [^\n]+\n+/, '')
    .replace(/^> The whole course in one diagram - full notes on the visual notes page\.\n+/m, '')
    .replace(/^> \*\*Previous:\*\* [^\n|]+\| \*\*Next:\*\*[^\n]+\n+/m, '')
    .replace(/^> \*\*Next:\*\*[^\n]+\n+/m, '');
  const first = entryIds[course] === id && openings[course];
  if (first) {
    const [prompt, example, reason] = first;
    return '> **' + prompt + '**\n\n' + example + '\n\n' + reason + '\n\n---\n\n' + clean;
  }
  const [question, tip] = prompts[id]?.split('\n\n') ?? [];
  if (!question) return clean;
  return '> **' + question + '**\n\n' + (tip ? tip + '\n\n' : '') + clean;
}
