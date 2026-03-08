import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="card">
    <Link to={`/recipe/${recipe.idMeal}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        background: 'white',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s'
      }}>
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
        />
        <div style={{ padding: '15px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>{recipe.strMeal}</h3>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>{recipe.strCategory}</p>
        </div>
      </div>
    </Link>
    </div>
  );
};

export default RecipeCard;