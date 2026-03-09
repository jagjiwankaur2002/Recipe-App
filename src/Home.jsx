import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CuisineCard from './Components/Cusiniecard';
import RecipeCard from './Components/RecipeCard';
import Navbar from './Components/Navbar';

const Home = () => {
  const [cuisines, setCuisines] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch cuisines and random recipes on load
  useEffect(() => {
    fetchData();
  }, []);

const fetchData = async (query = '') => {
  setLoading(true);

  try {
    // Fetch cuisines
 const cuisinesRes = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
    const cuisinesData = await cuisinesRes.json();

    let recipesData;

    if (query) {
      // Search recipes
      const recipesRes = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      recipesData = await recipesRes.json();
      setRecipes(recipesData.meals || []);
    } else {
      // Fetch 12 random recipes
      const requests = [];

      for (let i = 0; i < 12; i++) {
        requests.push(
          fetch('https://www.themealdb.com/api/json/v1/1/random.php')
        );
      }

      const responses = await Promise.all(requests);
      const data = await Promise.all(responses.map(res => res.json()));

      const meals = data.map(item => item.meals[0]);
      setRecipes(meals);
    }

    setCuisines(cuisinesData.categories || []);
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    setLoading(false);
  }
};


  const handleSearch = (term) => {
    setSearchTerm(term);
    fetchData(term);
  };

  return (
    <div className="container">
      <Navbar onSearch={handleSearch} searchTerm={searchTerm} />
      
      <div style={{ textAlign: 'center', 
        marginBottom: '30px' }}>
        <h1>Find Your Next Meal</h1>
        <p style={{ color: '#666' }}>Browse cuisines or search for recipes</p>
      </div>

      {loading ? (
        <div className="loading">Loading delicious recipes...</div>
      ) : (
        <>
          {/* Cuisines Section */}
          {!searchTerm && (
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ marginBottom: '20px' }}>Browse by Cuisine</h2>
              <div className="cuisine-grid">
               
                {cuisines.map((cuisine) => (
                  <CuisineCard key={cuisine.idCategory} cuisine={cuisine} />
                ))}
              </div>
            </div>
          )}

          {/* Recipes Section */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>
              {searchTerm ? `Search Results for "${searchTerm}"` : 'Popular Recipes'}
            </h2>
            <div className="recipe-grid ">
              {recipes.length > 0 ? (
                recipes.map((recipe) => (
                  <RecipeCard key={recipe.idMeal} recipe={recipe} />
                ))
              ) : (
                <div className="loading">No recipes found.</div>
              )}
            </div>
          </div>
        </>
      )}
    </div>

  );
};

export default Home;