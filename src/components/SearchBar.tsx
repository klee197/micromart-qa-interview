interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="search-input">Search products</label>
      <input
        id="search-input"
        data-testid="search-input"
        type="text"
        placeholder="Search by name or brand…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
