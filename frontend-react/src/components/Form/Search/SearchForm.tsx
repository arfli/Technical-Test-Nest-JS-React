interface Props {
  onSearch: (value: string) => void;
}

export default function SearchForm({ onSearch }: Props) {
  return (
    <div className="mb-3">
      <input
        className="form-control"
        placeholder="Search todos..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
