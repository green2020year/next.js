import { Suspense, useState } from 'react';

export default function Home() {

  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  async function loadTodos() {

    const res = await fetch('/api/test');
    switch (res.status) {
      case 200:
        const data = await res.json();
        setTodos(data.todos);
        break;
      case 404:
        const err = await res.json();
        setError(err.error);
        break;
      case 500:
        const error = await res.json();
        setError(error.error);
        return;
    }
  }

  return (
    <>
      {error && <p>{error}</p>}

      <Suspense fallback={<p>Loading...</p>}>
        <button onClick={loadTodos}>
          Load JSON
        </button>
        {todos.map(todo => (
          <p key={todo.id}>
            {todo.id} : {todo.todo} : {todo.completed ? 'Completed' : 'Not Completed'}
          </p>
        ))}
      </Suspense>
    </>
  );
}