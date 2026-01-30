import { Todo, ApiTodoStatus } from "../types/todo";
import { handleResponse } from "../utils/api-handler";

const BASE_URL = process.env.REACT_APP_BACKEND_URL + "/api/todos";

export async function getTodos(search = ""): Promise<Todo[]> {
  const res = await fetch(`${BASE_URL}?search=${search}`);
  return handleResponse(res);
}

export async function createTodo(title: string): Promise<Todo> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  return handleResponse(res);
}

export async function updateTodo(
  id: number,
  payload: { status: ApiTodoStatus; problem_desc?: string; title?: string }
): Promise<Todo> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return handleResponse(res);
}
