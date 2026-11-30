import { describe, expect, it } from 'vitest';
import {
  MAX_TEXT_LENGTH,
  addTodo,
  clearDone,
  filterTodos,
  removeTodo,
  stats,
  toggleTodo,
  type Todo,
} from './todos';

const sample: Todo[] = [
  { id: '1', text: 'Süt al', done: false },
  { id: '2', text: 'CI/CD öğren', done: true },
  { id: '3', text: 'Vercel’e deploy et', done: false },
];

describe('addTodo', () => {
  it('yeni görevi listenin sonuna ekler', () => {
    const result = addTodo([], 'Kitap oku', 'x');
    expect(result).toEqual([{ id: 'x', text: 'Kitap oku', done: false }]);
  });

  it('baştaki ve sondaki boşlukları temizler', () => {
    const [todo] = addTodo([], '   Yürüyüş   ', 'x');
    expect(todo.text).toBe('Yürüyüş');
  });

  it('boş metni reddeder', () => {
    expect(() => addTodo([], '   ')).toThrow('boş olamaz');
  });

  it('çok uzun metni reddeder', () => {
    expect(() => addTodo([], 'a'.repeat(MAX_TEXT_LENGTH + 1))).toThrow();
  });

  it('orijinal diziyi değiştirmez (immutability)', () => {
    const original: Todo[] = [];
    addTodo(original, 'Test', 'x');
    expect(original).toHaveLength(0);
  });
});

describe('toggleTodo', () => {
  it('sadece verilen id’nin durumunu değiştirir', () => {
    const result = toggleTodo(sample, '1');
    expect(result[0].done).toBe(true);
    expect(result[1].done).toBe(true);
    expect(result[2].done).toBe(false);
  });
});

describe('removeTodo', () => {
  it('görevi siler', () => {
    expect(removeTodo(sample, '2').map((t) => t.id)).toEqual(['1', '3']);
  });
});

describe('clearDone', () => {
  it('tamamlanan görevleri temizler', () => {
    expect(clearDone(sample).every((t) => !t.done)).toBe(true);
  });
});

describe('filterTodos', () => {
  it.each([
    ['all', 3],
    ['active', 2],
    ['done', 1],
  ] as const)('%s filtresi %i görev döndürür', (filter, count) => {
    expect(filterTodos(sample, filter)).toHaveLength(count);
  });
});

describe('stats', () => {
  it('sayıları doğru hesaplar', () => {
    expect(stats(sample)).toEqual({ total: 3, done: 1, active: 2 });
  });
});
