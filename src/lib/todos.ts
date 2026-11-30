// Uygulamanın "iş mantığı" burada: saf (pure) fonksiyonlar.
// DOM'a dokunmadıkları için test etmeleri çok kolay — CI'da bunları test ediyoruz.

export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export type Filter = 'all' | 'active' | 'done';

export const MAX_TEXT_LENGTH = 120;

export function addTodo(todos: Todo[], text: string, id: string = crypto.randomUUID()): Todo[] {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error('Görev metni boş olamaz');
  }
  if (trimmed.length > MAX_TEXT_LENGTH) {
    throw new Error(`Görev metni en fazla ${MAX_TEXT_LENGTH} karakter olabilir`);
  }
  return [...todos, { id, text: trimmed, done: false }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((t) => t.id !== id);
}

export function clearDone(todos: Todo[]): Todo[] {
  return todos.filter((t) => !t.done);
}

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((t) => !t.done);
    case 'done':
      return todos.filter((t) => t.done);
    default:
      return todos;
  }
}

export function stats(todos: Todo[]): { total: number; done: number; active: number } {
  const done = todos.filter((t) => t.done).length;
  return { total: todos.length, done, active: todos.length - done };
}
