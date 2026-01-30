import { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import { Todo } from "./types/todo";

import TodoForm from "./components/Form/Todo/TodoForm";
import SearchForm from "./components/Form/Search/SearchForm";
import TodoTable from "./components/Table/Todo/TodoTable";
import TodoDetail from "./components/Detail/Todo/TodoDetail";

export default function App() {
  const {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateStatus,
  } = useTodos();

  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  return (
    <div className="container py-4">
      <h2 className="mb-4">📝 Todo App</h2>

      {/* Add Todo */}
      <TodoForm onSubmit={addTodo} />

      {/* Search */}
      <SearchForm onSearch={fetchTodos} />

      {/* Status */}
      {loading && (
        <div className="alert alert-info mt-3">
          Loading...
        </div>
      )}

      {error && (
        <div className="alert alert-danger mt-3">
          {error}
        </div>
      )}

      {/* Table */}
      <TodoTable
        todos={todos}
        onSelect={setSelectedTodo}
        onStatusChange={updateStatus}
      />

      {/* Detail Modal */}
      {selectedTodo && (
        <TodoDetail
          todo={selectedTodo}
          onClose={() => setSelectedTodo(null)}
          onSave={updateStatus}
        />
      )}
    </div>
  );
}
