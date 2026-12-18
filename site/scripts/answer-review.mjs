import fs from 'node:fs';
import { createHash } from 'node:crypto';

const reviewed = JSON.parse(fs.readFileSync(new URL('./worked-corrections.json', import.meta.url), 'utf8'));

// Apply a reviewed answer only to the exact question and solution it replaces.
// Multiple sections can use the same question number or heading.
export function reviewAnswers(lesson, id) {
  if (!Object.hasOwn(reviewed, id)) return lesson;
  const lines = lesson.split('\n');
  for (const { start, lines: count, digest, replacement } of reviewed[id]) {
    const index = lines.findIndex(
      (line, i) =>
        line === start &&
        createHash('sha256')
          .update(
            lines
              .slice(i, i + count)
              .join('\n')
              .trimEnd(),
          )
          .digest('hex') === digest,
    );
    if (index === -1) throw new Error('Review changed source in ' + id + ' near ' + start);
    lines.splice(index, count, replacement);
  }
  const edited = lines.join('\n');
  if (id !== 'gate-cs-preparation--24-gate-2024-solved') return edited;
  return edited
    .replace(
      'GATE Computer Science 2024',
      'GATE Computer Science 2024 practice set. Some questions and options have been adapted for study.',
    )
    .replace('| 20 | B | Math | Medium |', '| 20 | A | Math | Medium |');
}
