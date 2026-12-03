import type { ChangeEvent } from 'react';

interface SearchInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
}

export function SearchInput({
  id,
  label,
  value,
  onChange,
  placeholder = 'Search...',
}: SearchInputProps) {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="search-field">
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="search-input"
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
        aria-label={label}
      />
      {value.length > 0 && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={handleClear}
          aria-label="Clear search query"
        >
          ×
        </button>
      )}
    </div>
  );
}
