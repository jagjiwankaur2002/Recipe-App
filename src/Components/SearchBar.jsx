import React from 'react';

const SearchBar = ({ onSearch, searchTerm }) => {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <input
        type="text"
        placeholder="Search recipes..."
        value={searchTerm || ''}
        onChange={(e) => onSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 45px 12px 15px',
          borderRadius: '25px',
          border: '1px solid #ddd',
          outline: 'none',
          fontSize: '1rem'
        }}
      />
      {searchTerm && (
        <button
          onClick={() => onSearch('')}
          style={{
            position: 'absolute',
            right: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#888',
            fontSize: '1.2rem'
          }}
        >
          
        </button>
      )}
    </div>
  );
};

export default SearchBar;