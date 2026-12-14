export const pythonCourse = '/ai-engineering-placement/01-python-programming/';
export const firstPythonLesson = `${pythonCourse}01-python-basics/`;
export const pythonResumeKey = 'aej:python-last-lesson';

export function isPythonLesson(path: string): boolean {
  return /^\/ai-engineering-placement\/01-python-programming\/\d{2}-[a-z0-9-]+\/?$/.test(path);
}
