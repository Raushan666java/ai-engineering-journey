import fs from 'node:fs';
const read = (file) => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
const lessons = read('./course-lessons.json'),
  openings = read('./course-openings.json'),
  entries = read('./opening-lessons.json');
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function guide(courses) {
  const items = courses.map(({ id, title, chapters }, index) => {
    const chapter = entries[id];
    if (!lessons[id] || !chapters.some((c) => c.id === chapter))
      throw Error('Missing course walkthrough for ' + id);
    const [heading, example, lesson] = lessons[id],
      [problem, start, end] = openings[id];
    const lang = ['geeta-darshan', 'vigyan-bhairav-tantra', 'hindi-language'].includes(id) ? 'hi' : 'en';
    return `<article id="${id}"><header><span>${String(index + 1).padStart(2, '0')}</span> ${esc(title)}</header>
 <div lang="${lang}"><h2>${esc(heading)}</h2><blockquote>${esc(problem)}</blockquote>
 <p>${esc(start)}</p><p>${esc(end)}</p><hr><p>${esc(example)}</p><p>${esc(lesson)}</p></div>
 <footer><a href="https://raushan666java.github.io/ai-engineering-journey/app/chapter/${chapter}/">Continue in the course →</a><a href="#top">Back to top ↑</a></footer></article>`;
  });
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI Study · Worked examples</title>
<style>
:root{color-scheme:light dark;--paper:#f8f8f4;--ink:#192838;--accent:#06675f;--tint:#e1f3ee;--edge:#c6d8d5;--card:#fff}
@media(prefers-color-scheme:dark){:root{--paper:#11161e;--ink:#e6eaf3;--accent:#80dfcd;--tint:#163532;--edge:#395059;--card:#1b222c}}
*{box-sizing:border-box}body{background:var(--paper);color:var(--ink);margin:0 auto;padding:40px 14px;max-width:780px;font:17px/1.7 system-ui,sans-serif;overflow-wrap:anywhere}
h1,h2{line-height:1.2;letter-spacing:-.03em;text-wrap:balance}h1{font-size:clamp(36px,6vw,52px);margin:.25em 0}h2{font-size:clamp(26px,4vw,34px);margin:.65em 0}
header,small{color:var(--accent);font-weight:700}header span{display:inline-block;margin-right:8px;border-radius:8px;background:var(--tint);padding:2px 9px}
article{background:var(--card);border:1px solid var(--edge);border-radius:20px;padding:clamp(18px,5vw,48px);margin:24px 0}
blockquote{background:var(--tint);border-radius:14px;padding:16px 20px;margin:24px 0;font-weight:600}
p{font:1.15em/1.72 Georgia,serif}hr{margin:30px auto;border:none;border-top:2px solid var(--edge);width:52px}
footer,nav{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:15px}
a{color:var(--accent);text-underline-offset:4px;font-weight:600}
input,select{flex:1 1 250px;width:100%;min-width:0;padding:12px;font:inherit;border:1px solid var(--edge);border-radius:10px;background:var(--card);color:var(--ink)}
@media print{body{padding:0;font-size:13px}article{break-inside:avoid;padding:0;border:none}nav,footer,output{display:none}}
</style></head><body id="top"><small>AI STUDY &nbsp; / &nbsp; COURSE COMPANION</small><h1>Worked examples</h1>
<p>Read one idea at a time. Save this page for offline reading or print a selection using your browser.</p>
<nav><input type="search" aria-label="Search examples" placeholder="Search a topic or phrase"><select aria-label="Choose a course"><option value="">All courses</option>${courses.map((c) => '<option value="' + c.id + '">' + esc(c.title) + '</option>').join('')}</select></nav>
<output aria-live="polite"></output><main>${items.join('\n')}</main>
<script>
const search=document.querySelector('input'), course=document.querySelector('select'),items=[...document.querySelectorAll('article')];
function filter(){let n=0;for(const item of items){item.hidden=!!((course.value&&course.value!==item.id)||!item.textContent.toLowerCase().includes(search.value.trim().toLowerCase()));if(!item.hidden)n++}document.querySelector('output').textContent=n?n+' of '+items.length+' examples':'No matches. Clear the search or choose all courses.'}
search.oninput=course.onchange=filter;filter()
</script></body></html>`;
}
