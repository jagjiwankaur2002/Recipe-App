import React from 'react';
import { Link } from 'react-router-dom';

const CuisineCard = ({ cuisine }) => {
  return (
    <Link to={`/cuisine/${cuisine.strCategory}`} className="card">
      <img 
        src={cuisine.strCategoryThumb} 
        alt={cuisine.strCategory}
        onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
      />
      <div className="card-content">
        <h3 className="card-title">{cuisine.strCategory}</h3>
        <p className="card-category">{cuisine.strCategory} Recipes</p>
      </div>
    </Link>
  );
};

export default CuisineCard;