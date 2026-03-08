import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {

   const [term, setTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(term);
  };
 
  return (
       <form onSubmit={handleSubmit}>
    <div style={{ position: 'relative', width: '100%', maxWidth: '100px', margin:'6px' }}>
      <input
        type="text"
        placeholder="Search recipes..."
           value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 45px 12px 15px',
          borderRadius: '25px',
          border: '1px solid #ddd',
          outline: 'none',
          
        }}
/>      
    </div>
    </form>

  );
};

export default SearchBar;