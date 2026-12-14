const byId = (id) => document.getElementById(id);
let course;
let active;
let saving = false;
let sourceRequest;

async function api(path, method = 'GET') {
  const response = await fetch(path, { method });
  if (!response.ok) throw new Error('Request failed');
  return response.json();
}

function renderProgress() {
  const { lessons, completed } = course;
  byId('progress').max = lessons.length;
  byId('progress').value = completed.length;
  byId('progress-label').textContent = `${completed.length} of ${lessons.length} labs complete`;
  byId('completion').textContent = completed.includes(active.id) ? 'Undo completion' : 'Mark complete';
  for (const button of byId('lessons').querySelectorAll('button')) {
    const lesson = lessons.find(({ id }) => id === button.dataset.lesson);
    button.textContent = completed.includes(lesson.id) ? `✓ ${lesson.title}` : lesson.title;
    button.setAttribute('aria-current', String(lesson === active));
  }
}

async function select(lesson) {
  active = lesson;
  const request = Symbol();
  sourceRequest = request;
  byId('lesson').hidden = false;
  byId('title').textContent = lesson.title;
  byId('objective').textContent = lesson.objective;
  byId('command').textContent = `python lessons/${lesson.filename}`;
  byId('source').textContent = 'Loading source…';
  renderProgress();
  try {
    const { source } = await api(`/api/lessons/${lesson.id}/source`);
    if (sourceRequest === request) byId('source').textContent = source;
  } catch {
    if (sourceRequest === request) byId('source').textContent = 'Source unavailable. Select the lesson to retry.';
  }
}

byId('completion').addEventListener('click', async () => {
  if (saving) return;
  saving = true;
  byId('completion').disabled = true;
  byId('status').textContent = '';
  const method = course.completed.includes(active.id) ? 'DELETE' : 'PUT';
  try {
    course.completed = (await api(`/api/lessons/${active.id}/completion`, method)).completed;
    renderProgress();
    byId('status').textContent = 'Progress saved.';
  } catch {
    byId('status').textContent = 'Progress could not be saved. Try again.';
  } finally {
    saving = false;
    byId('completion').disabled = false;
  }
});

try {
  course = await api('/api/course');
  for (const lesson of course.lessons) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.lesson = lesson.id;
    button.addEventListener('click', () => select(lesson));
    item.append(button);
    byId('lessons').append(item);
  }
  await select(course.lessons.find(({ id }) => !course.completed.includes(id)) ?? course.lessons[0]);
} catch {
  byId('status').textContent = 'The course could not load. Reload the page to retry.';
}
