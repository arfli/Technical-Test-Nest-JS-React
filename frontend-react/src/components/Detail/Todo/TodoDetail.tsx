import { useState } from "react";
import { Todo, ApiTodoStatus } from '../../../types/todo';
import { STATUS_OPTIONS, statusConfig } from "../../../utils/status";

type Props = {
  todo: Todo;
  onClose: () => void;
  onSave: (id: number, status: ApiTodoStatus, problem_desc?: string, title?: string) => void;
};

export default function TodoDetail({ todo, onClose, onSave }: Props) {
  const [status, setStatus] = useState<ApiTodoStatus>(todo.status);
  const [problemDesc, setProblemDesc] = useState(todo.problem_desc ?? "");
  const [title, setTitle] = useState(todo.title);
  const [error, setError] = useState<string | null>(null);
const [saving, setSaving] = useState(false);


const handleSave = async () => {
  setError(null);
  setSaving(true);

  try {
    await onSave(
      todo.id,
      status,
      status === "problem" ? problemDesc : undefined,
      title
    );
    onClose();
  } catch (e: any) {
    setError(e.message);
  } finally {
    setSaving(false);
  }
};

  const current = statusConfig(status);

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div className="modal show d-block">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Todo Detail</h5>
              <button className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
            {error && (
  <div className="alert alert-danger py-2">
    {error}
  </div>
)}

              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <span className={`badge bg-${current.color} mb-2`}>
                {current.label}
              </span>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as ApiTodoStatus)
                  }
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              {status === "problem" && (
                <div className="mb-3">
                  <label className="form-label">Problem Description</label>
                  <textarea
                    className="form-control"
                    value={problemDesc}
                    onChange={(e) => setProblemDesc(e.target.value)}
                  />
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                  Save
                </button>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}