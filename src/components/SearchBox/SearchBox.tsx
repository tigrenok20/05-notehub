import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onChange: (input: string) => void;
}

export default function SearchBox({ onChange }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
