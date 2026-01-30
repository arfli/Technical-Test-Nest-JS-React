import { useState } from "react";
import AddButton from "../../Buttons/Add/AddButton";

interface Props {
  onSubmit: (title: string) => Promise<void>;
}

export default function TodoForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);

    try {
      await onSubmit(title);
      setTitle("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-3">
      <div className="input-group">
        <input
          className={`form-control ${error ? "is-invalid" : ""}`}
          placeholder="New todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
        Add
                </button>
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
    </div>
  );
}
