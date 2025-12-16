import styles from "./SearchBar.module.scss";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({
  value,
  onChange,
  onSearch,
}: SearchBarProps) {
  return (
    <div className={styles["search-bar"]}>
      <input
        type="text"
        className={styles["search-bar__input"]}
        placeholder="Поиск..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button className={styles["search-bar__button"]} onClick={onSearch}>
        Поиск
      </button>
    </div>
  );
}
