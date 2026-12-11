import { useState } from 'react';

export default function Home() {
  type Todo = {
    id: number;
    todo: string;
    completed: boolean;
    //userId: number;
  };


  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function loadTodos() {
    try {
      const response = await fetch("https://dummyjson.com/todos", {
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        setError(`Error: ${response.statusText}`);
        return;
      }

      const json = await response.json();
      setTodos(json.todos);
      return;
    } catch (error) {
      // TypeScript での TimeoutError 判定
      if (error instanceof DOMException && error.name === 'TimeoutError') {
        setError("リクエストがタイムアウトしました");
      } else if (error instanceof DOMException && error.name === 'AbortError') {
        setError('リクエストが手動でキャンセルされました');
      } else {
        setError('その他のネットワークエラー');
      }
    }
  }

  return (
    <>
      {error && <p>{error}</p>}
      <button onClick={loadTodos}>
        Load JSON
      </button>
      {todos.map(todo => (
        <p key={todo.id}>
          {todo.id} : {todo.todo} : {todo.completed ? 'Completed' : 'Not Completed'}
        </p>
      ))}
    </>
  );
}