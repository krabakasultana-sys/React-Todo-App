import { useState, useEffect, useMemo, useCallback } from 'react';

const initTodos = [
  { id: 1, text: 'Learn React Hooks', done: false, priority: 'high' },
  { id: 2, text: 'Build a to-do app', done: false, priority: 'med' },
];

const priorityStyles = {
  high: { background: '#FCEBEB', color: '#A32D2D' },
  med:  { background: '#FAEEDA', color: '#854F0B' },
  low:  { background: '#EAF3DE', color: '#3B6D11' },
};

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('my-todos');
    return saved ? JSON.parse(saved) : initTodos;
  });
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('med');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback(() => {
    if (!input.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), text: input.trim(), done: false, priority }]);
    setInput('');
  }, [input, priority]);

  const toggle = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }, []);

  const remove = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.done);
    if (filter === 'done')   return todos.filter(t => t.done);
    return todos;
  }, [todos, filter]);

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', padding: '0 16px', fontFamily: "'DM Sans', sans-serif" }}>
      <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 28, letterSpacing: -0.5, marginBottom: 24 }}>
        My <em style={{ fontStyle: 'italic', color: '#B85A30' }}>tasks</em>
      </h1>

      {/* Input row */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Add a task..."
          style={{ flex: 1, padding: '9px 12px', fontSize: 14, borderRadius: 8, border: '0.5px solid #ccc', outline: 'none' }}
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          style={{ padding: '9px 8px', fontSize: 13, borderRadius: 8, border: '0.5px solid #ccc' }}
        >
          <option value="high">High</option>
          <option value="med">Med</option>
          <option value="low">Low</option>
        </select>
        <button
          onClick={addTodo}
          style={{ padding: '9px 16px', background: '#B85A30', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 500, cursor: 'pointer', fontSize: 13 }}
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '5px 14px', fontSize: 13, borderRadius: 99, cursor: 'pointer', border: '0.5px solid',
              background: filter === f ? '#FAECE7' : 'transparent',
              borderColor: filter === f ? '#F0997B' : '#ddd',
              color: filter === f ? '#993C1D' : '#888',
              fontWeight: filter === f ? 500 : 400,
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Todo items */}
      {filtered.length === 0 && (
        <p style={{ textAlign: 'center', color: '#aaa', fontStyle: 'italic', fontSize: 14 }}>Nothing here yet.</p>
      )}
      {filtered.map(todo => (
        <div
          key={todo.id}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', marginBottom: 8, background: '#fff', border: '0.5px solid #e8e8e8', borderRadius: 12 }}
        >
          <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} style={{ accentColor: '#B85A30', width: 17, height: 17, cursor: 'pointer' }} />
          <span style={{ flex: 1, fontSize: 14, textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? '#bbb' : '#222' }}>
            {todo.text}
          </span>
          <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 99, fontWeight: 500, ...priorityStyles[todo.priority] }}>
            {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
          </span>
          <button onClick={() => remove(todo.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: 16, lineHeight: 1 }}>✕</button>
        </div>
      ))}
    </div>
  );
}

export default App;