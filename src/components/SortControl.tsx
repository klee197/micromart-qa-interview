import type { SortOption } from '../types';

interface SortControlProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <div className="sort-control">
      <label htmlFor="sort-select">Sort by</label>
      <select
        id="sort-select"
        data-testid="sort-control"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
      </select>
    </div>
  );
}
