import React, { useState, useEffect } from 'react';
import RecipeCard from '../Components/RecipeCard';
import SearchBar from '../Components/SearchBar';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  

  // Fetch Random Recipes on Load
  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async (query = '') => {
    setLoading(true);
try {
      if (query && query.trim() !== "")  {

     const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
      const data = await res.json();
      setRecipes(data.meals || []);
      }

      else {  

      const dishes = ["chicken","beef","rice","paneer","pasta","pizza"];

      const requests = dishes.map(dish =>
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${dish}`)
        .then(res => res.json())
      );


    const responses = await Promise.all(requests);

    const allMeals = responses.flatMap(r => r.meals || []);

      setRecipes(allMeals);
    }


    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    // setSearchTerm(term);
    fetchRecipes(term);
  };

  return (
    <div className="container">
        <div className="row justify-content-center">
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Find Your Next Meal</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      {loading ? (
        <div className="loading">Loading delicious recipes...</div>
      ) : recipes.length === 0 ? (
        <div className="loading">No recipes found.</div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
    </div>
  );
};

export default Home;