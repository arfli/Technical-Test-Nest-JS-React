import { useEffect, useState } from "react";
import { Todo, ApiTodoStatus } from "../types/todo";
import * as api from "../api/todo.api";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async (search = "") => {
    try {
      setLoading(true);
      setError(null);
      setTodos(await api.getTodos(search));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title: string) => {
    await api.createTodo(title);
    await fetchTodos();
  };

  const updateStatus = async (
    id: number,
    status: ApiTodoStatus,
    problem_desc?: string,
    title?: string
  ) => {
    await api.updateTodo(id, { status, problem_desc, title });
    await fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateStatus,
  };
}
