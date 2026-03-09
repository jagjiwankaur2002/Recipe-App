import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import RecipeCard from '../Components/RecipeCard';
import Navbar from '../Components/Navbar';

const CuisineList = () => {
  const { cuisine } = useParams();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCuisineRecipes();
  }, [cuisine]);

  const fetchCuisineRecipes = async (query = '') => {
    setLoading(true);
    try {
      let url = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=';
      if (query) {
        url += query;
      } else {
        url += cuisine;
      }
      
      const res = await fetch(url);
      const data = await res.json();
      
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    fetchCuisineRecipes(term);
  };

  return (
    <div className="container">
      <Navbar onSearch={handleSearch} searchTerm={searchTerm} />
      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <Link to="/" className="back-btn">← Back to Home</Link>
        <h1>{cuisine} Recipes</h1>
        <p style={{ color: '#666' }}>Explore {cuisine} cuisine dishes</p>
      </div>

      {loading ? (
        <div className="loading">Loading {cuisine} recipes...</div>
      ) : recipes.length === 0 ? (
        <div className="loading">No {cuisine} recipes found.</div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CuisineList;