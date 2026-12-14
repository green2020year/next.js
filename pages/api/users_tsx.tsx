
import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  //userId: number;
};

type TodosResponses = {
  todos: Todo[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {

  const response = await fetch(
    "https://dummyjson.com/todos"
  );

  const data: TodosResponses = await response.json();
  const todos = data.todos;
  console.log(todos);
  const html = renderToStaticMarkup(
    <>
      <h1>Todos......................??? </h1>

      {
        todos.map(todo => (
          <p key={todo.id}>
            {todo.id} : {todo.todo} : {todo.completed ? 'Completed' : 'Not Completed'}
          </p>
        ))
      }
    </>
  );

  res.setHeader("Content-Type", "text/html; charset=utf-8");

  res.status(200).send(
    "<!DOCTYPE html>" + html
  );
}
