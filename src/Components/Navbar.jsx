import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

const Navbar = ({ onSearch, searchTerm }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🍳 RecipeApp</Link>
      <SearchBar onSearch={onSearch} searchTerm={searchTerm} ms-2/>
    </nav>
  );
};

export default Navbar;