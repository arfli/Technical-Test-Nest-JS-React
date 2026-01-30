interface Props {
  onClick: () => void | Promise<void>;
  disabled?: boolean;
}

export default function AddButton({ onClick, disabled }: Props) {
  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={onClick}
      disabled={disabled}
    >
      Add
    </button>
  );
}
