import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  return (
    <Link to={`/recipe/${recipe.idMeal}`} className="card">
      <img 
        src={recipe.strMealThumb} 
        alt={recipe.strMeal}
        onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
      />
      <div className="card-content">
        <h3 className="card-title">{recipe.strMeal}</h3>
        <p className="card-category">{recipe.strCategory || 'Recipe'}</p>
      </div>
    </Link>
  );
};

export default RecipeCard;
