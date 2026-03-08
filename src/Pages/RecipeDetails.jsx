import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const RecipeDetail = () => {
   const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

      const fetchRecipe = async () => {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      setRecipe(data.meals[0]);
      setLoading(false);
  };

    fetchRecipe();
  }, [id]);

  if (loading) return <div className="loading">Loading recipe details...</div>;
  if (!recipe) return <div className="loading">Recipe not found</div>;

//   Parse ingredients (TheMealDB stores ingredients as "strIngredient1", "strMeasure1", etc.)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push({
        item: recipe[`strIngredient${i}`],
        measure: recipe[`strMeasure${i}`],
      });
    }
  }

  return (
    <div className="container">
        <div className="row justify-content-center">
      <Link to="/" style={{ display: "inline-block", marginBottom: "20px", color: "#666" }}>← Back to Home</Link>
      
      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          style={{ flex: "1", minWidth: "300px", borderRadius: "10px" }}
        />
        
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>{recipe.strMeal}</h1>
          <p style={{  color: "#666", fontSize: "1.2rem"  }}>Category: {recipe.strCategory} | {recipe.strArea}</p>
          
          <h3>Ingredients</h3>
          <ul style={{  listStyle: "none", padding: 0  }}>
            {ingredients.map((ing, index) => (
              <li key={index} style={{borderBottom: "1px solid #eee", padding: "8px 0" }}>
                <strong>{ing.measure}</strong> {ing.item}
              </li>
            ))}
          </ul>

          <h3>Instructions</h3>
          <p style={{ lineHeight: "1.6" }}>{recipe.strInstructions}</p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default RecipeDetail;