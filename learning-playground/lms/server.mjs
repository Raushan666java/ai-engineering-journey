import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { lessons } from './catalog.mjs';

const database = new DatabaseSync(process.env.LMS_DB ?? new URL('./progress.sqlite', import.meta.url));
database.exec(`
  CREATE TABLE IF NOT EXISTS completed (
    learner TEXT NOT NULL,
    lesson TEXT NOT NULL,
    PRIMARY KEY (learner, lesson)
  ) STRICT;
`);
const list = database.prepare('SELECT lesson FROM completed WHERE learner = ?');
const complete = database.prepare('INSERT OR IGNORE INTO completed VALUES (?, ?)');
const undo = database.prepare('DELETE FROM completed WHERE learner = ? AND lesson = ?');

const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
]);

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

const server = createServer((request, response) => {
  try {
    const path = request.url.split('?')[0];
    const asset = assets.get(path);
    if (request.method === 'GET' && asset) {
      response.writeHead(200, { 'Content-Type': asset[1] });
      return response.end(readFileSync(new URL(asset[0], import.meta.url)));
    }

    const lessonRoute = /^\/api\/lessons\/([a-z]+)\/(source|completion)$/.exec(path);
    const lesson = lessons.find(({ id }) => id === lessonRoute?.[1]);
    if (request.method === 'GET' && lessonRoute?.[2] === 'source' && lesson) {
      const source = readFileSync(new URL(`../lessons/${lesson.filename}`, import.meta.url), 'utf8');
      return json(response, 200, { source });
    }
    const reading = request.method === 'GET' && path === '/api/course';
    const updating = lesson && lessonRoute[2] === 'completion' && ['PUT', 'DELETE'].includes(request.method);
    if (!reading && !updating) return json(response, 404, { error: 'Route not found.' });

    let learner = /(?:^|;\s*)lms_learner=([a-f0-9-]{36})(?:;|$)/.exec(request.headers.cookie ?? '')?.[1];
    if (!learner) {
      learner = randomUUID();
      response.setHeader('Set-Cookie', `lms_learner=${learner}; Path=/; HttpOnly; SameSite=Strict; Max-Age=31536000`);
    }
    if (updating) {
      const statement = request.method === 'PUT' ? complete : undo;
      statement.run(learner, lesson.id);
    }
    const completed = list.all(learner).map(({ lesson }) => lesson);
    return json(response, 200, { title: 'AI Agent Engineering', lessons, completed });
  } catch (error) {
    console.error(error);
    if (!response.headersSent) return json(response, 500, { error: 'The LMS could not complete this request.' });
    response.destroy();
  }
});

server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () => {
  console.log(`Learning Playground is running at http://127.0.0.1:${server.address().port}`);
});
