import { useState } from 'react';
import { useStore } from '../store/useStore';

export default function TodoCard() {
  const todos = useStore((s) => s.todos);
  const addTodo = useStore((s) => s.addTodo);
  const toggleTodo = useStore((s) => s.toggleTodo);
  const deleteTodo = useStore((s) => s.deleteTodo);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const text = input.trim();
    if (!text) return;
    addTodo(text);
    setInput('');
  };

  return (
    <div className="mx-5 p-4 rounded-2xl" style={{ background: 'var(--bg-card)' }}>
      <h2 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
        Todos
      </h2>

      {todos.length === 0 && (
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>No todos yet</p>
      )}

      <div className="space-y-1 mb-3">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-3 py-1"
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                todo.completed
                  ? 'bg-blue-500 border-blue-500'
                  : ''
              }`}
              style={!todo.completed ? { borderColor: 'var(--border-color)' } : undefined}
            >
              {todo.completed && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <span
              className={`flex-1 text-sm ${
                todo.completed ? 'line-through' : ''
              }`}
              style={{ color: todo.completed ? 'var(--text-muted)' : 'var(--text-primary)' }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="hover:text-red-400 transition-colors text-lg leading-none px-1"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Delete"
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a todo..."
          className="flex-1 text-sm rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
          style={{
            background: 'var(--bg-input)',
            color: 'var(--text-primary)',
          }}
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-40 transition-colors"
        >
          Add
        </button>
      </form>
    </div>
  );
}
