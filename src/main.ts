import './style.css';
import {
  addTodo,
  clearDone,
  filterTodos,
  removeTodo,
  stats,
  toggleTodo,
  type Filter,
  type Todo,
} from './lib/todos';

const STORAGE_KEY = 'cicd-demo-todos';

function load(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

function save(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // depolama kullanılamıyorsa sessizce devam et
  }
}

let todos = load();
let filter: Filter = 'all';

const form = document.querySelector<HTMLFormElement>('#todo-form')!;
const input = document.querySelector<HTMLInputElement>('#todo-input')!;
const list = document.querySelector<HTMLUListElement>('#todo-list')!;
const errorEl = document.querySelector<HTMLParagraphElement>('#error')!;
const statsEl = document.querySelector<HTMLSpanElement>('#stats')!;
const clearBtn = document.querySelector<HTMLButtonElement>('#clear-done')!;
const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const versionEl = document.querySelector<HTMLSpanElement>('#version')!;

// Build sırasında Vite tarafından enjekte edilir (vite.config.ts'e bak)
versionEl.textContent = `${__APP_ENV__} · ${__COMMIT_SHA__.slice(0, 7)}`;

function update(next: Todo[]): void {
  todos = next;
  save(todos);
  render();
}

function render(): void {
  list.replaceChildren(
    ...filterTodos(todos, filter).map((todo) => {
      const li = document.createElement('li');
      li.className = todo.done ? 'done' : '';

      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.done;
      checkbox.addEventListener('change', () => update(toggleTodo(todos, todo.id)));
      const span = document.createElement('span');
      span.textContent = todo.text;
      label.append(checkbox, span);

      const del = document.createElement('button');
      del.className = 'delete';
      del.setAttribute('aria-label', 'Sil');
      del.textContent = '×';
      del.addEventListener('click', () => update(removeTodo(todos, todo.id)));

      li.append(label, del);
      return li;
    }),
  );

  if (list.children.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = filter === 'all' ? 'Henüz görev yok 🎉' : 'Bu filtrede görev yok';
    list.append(empty);
  }

  const s = stats(todos);
  statsEl.textContent = `${s.active} aktif · ${s.done} tamamlandı`;
  clearBtn.disabled = s.done === 0;
  filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  try {
    update(addTodo(todos, input.value));
    input.value = '';
    errorEl.textContent = '';
  } catch (err) {
    errorEl.textContent = (err as Error).message;
  }
});

clearBtn.addEventListener('click', () => update(clearDone(todos)));
filterBtns.forEach((b) =>
  b.addEventListener('click', () => {
    filter = b.dataset.filter as Filter;
    render();
  }),
);

render();
