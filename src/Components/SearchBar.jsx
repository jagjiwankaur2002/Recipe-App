import React, { useState } from 'react';

const SearchBar = ({ onSearch, defaultValue = '' }) => {
  const [value, setValue] = useState(defaultValue);

  const onClear = () => {
    setValue('');
    if (typeof onSearch === 'function') onSearch('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (typeof onSearch === 'function') onSearch(value);
  };

  return (
    <form className="search" onSubmit={onSubmit} role="search">
      <input
        className="search-input"
        type="text"
        placeholder="Search dishes..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="search-actions">
        {value && (
          <button
            type="button"
            className="search-clear"
            onClick={onClear}
            aria-label="Clear search"
            title="Clear"
          >
            ×
          </button>
        )}

        <button type="submit" className="search-go" aria-label="Search" title="Search">
          <span aria-hidden="true">🔎</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
