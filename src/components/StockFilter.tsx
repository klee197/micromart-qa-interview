interface StockFilterProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function StockFilter({ checked, onChange }: StockFilterProps) {
  return (
    <div className="stock-filter">
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        In stock only
      </label>
    </div>
  );
}
