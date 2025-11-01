import { useState } from 'react';

interface AddTodoProps {
  addTodo: (text: string) => void;
}

function AddTodo({ addTodo }: AddTodoProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    addTodo(value);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="Add a new task..."
        aria-label="Add todo"
        className="px-3 py-2 border rounded-md outline-none focus:ring-2"
      />
      <button type="submit" className="px-4 py-2 rounded-md border shadow-sm hover:shadow-md">
        Add New Item
      </button>
    </form>
  );
}

export default AddTodo;
