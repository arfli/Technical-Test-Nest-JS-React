import { Todo, ApiTodoStatus } from "../../../types/todo";
import { statusConfig } from "../../../utils/status";

interface Props {
  todos: Todo[];
  onSelect: (todo: Todo) => void;
  onStatusChange: (id: number, status: ApiTodoStatus) => void;
}

export default function TodoTable({
  todos,
  onSelect,
  onStatusChange,
}: Props) {
  return (
    <table className="table table-bordered table-hover">
      <thead className="table-light">
        <tr>
          <th style={{ width: 50 }}>#</th>
          <th>Title</th>
          <th style={{ width: 160 }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo, i) => (
          <tr key={todo.id}>
            <td>{i + 1}</td>
            <td
              role="button"
              className="text-primary"
              onClick={() => onSelect(todo)}
            >
              {todo.title}
            </td>
            <td>
  <select
    className={`form-select bg-${statusConfig(todo.status).color} text-white fw-bold`}
    value={todo.status}
    onChange={(e) =>
      onStatusChange(
        todo.id,
        e.target.value as ApiTodoStatus
      )
    }
  >
    <option className="button bg-secondary" value="created">Created</option>
    <option className="button bg-primary" value="on_going">On going</option>
    <option className="button bg-success" value="completed">Completed</option>
    <option className="button bg-danger" value="problem">Problem</option>
  </select>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
