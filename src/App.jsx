import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import CuisineList from './Pages/CuisineList';
import RecipeDetail from './Pages/RecipeDetails';
import Login from './Pages/Login';
import ProtectedRoute from './Components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cuisine/:cuisine" element={<CuisineList />} />
        <Route
          path="/recipe/:id"
          element={
            <ProtectedRoute>
              <RecipeDetail />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
