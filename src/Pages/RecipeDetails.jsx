import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  const fetchRecipe = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      setRecipe(data.meals[0]);
    } catch (error) {
      console.error("Error fetching recipe:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  if (loading) return <div className="loading">Loading recipe details...</div>;
  if (!recipe) return <div className="loading">Recipe not found</div>;

  // Parse ingredients (TheMealDB stores ingredients as strIngredient1, strMeasure1, etc.)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push({
        item: recipe[`strIngredient${i}`],
        measure: recipe[`strMeasure${i}`]
      });
    }
  }

  return (
    <div className="container">
      <Navbar onSearch={handleSearch} searchTerm={searchTerm} />
      
      <div className="recipe-detail">
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
        />
        
        <div className="recipe-info">
          <Link to="/" className="back-btn">← Back to Home</Link>
          
          <h1>{recipe.strMeal}</h1>
          <p style={{ color: '#666', fontSize: '1.2rem' }}>
            Category: {recipe.strCategory} | {recipe.strArea}
          </p>
          
          <h3>Ingredients</h3>
          <ul>
            {ingredients.map((ing, index) => (
              <li key={index}>
                <strong>{ing.measure}</strong> {ing.item}
              </li>
            ))}
          </ul>
          
          <h3>Instructions</h3>
          <p style={{ lineHeight: '1.8' }}>
            {recipe.strInstructions}
          </p>
          
          <h3>Tags</h3>
          <p style={{ color: '#666' }}>
            {recipe.strTags || 'No tags available'}
          </p>
          
          <h3>Source</h3>
          <a 
            href={recipe.strSource} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#007bff', textDecoration: 'none' }}
          >
            {recipe.strSource}
          </a>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;