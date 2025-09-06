import React, { useEffect, useState } from 'react';
import { RecipeProvider, useRecipe } from '../context/RecipeContext';
import Header from './Header';
import SearchResults from './SearchResults';
import Recipe from './Recipe';
import Bookmarks from './Bookmarks';
import AddRecipe from './AddRecipe';
import Pagination from './Pagination';

const AppContent = () => {
  const { loadRecipe, loadSearchResults } = useRecipe();
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showAddRecipe, setShowAddRecipe] = useState(false);

  // Handle URL hash changes for recipe navigation
  useEffect(() => {
    const handleHashChange = () => {
      const id = window.location.hash.slice(1);
      if (id && id.trim() !== '') {
        loadRecipe(id);
      }
    };

    // Only run initial load if there's a hash
    if (window.location.hash) {
      handleHashChange();
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []); // Remove loadRecipe from dependencies to prevent infinite loop

  const handleAddRecipe = () => {
    setShowAddRecipe(true);
    setShowBookmarks(false);
  };

  const handleBookmarks = () => {
    setShowBookmarks(true);
    setShowAddRecipe(false);
  };

  const handleCloseAddRecipe = () => {
    setShowAddRecipe(false);
  };

  const handleCloseBookmarks = () => {
    setShowBookmarks(false);
  };

  return (
    <div className="container">
      <Header 
        onSearch={loadSearchResults} 
        onAddRecipe={handleAddRecipe}
        onBookmarks={handleBookmarks}
      />
      <main className="main">
        <div className="search-results">
          <SearchResults />
          <Pagination />
        </div>
        <Recipe />
      </main>
      <Bookmarks 
        isOpen={showBookmarks} 
        onClose={handleCloseBookmarks} 
      />
      <AddRecipe 
        isOpen={showAddRecipe} 
        onClose={handleCloseAddRecipe} 
      />
    </div>
  );
};

const App = () => {
  return (
    <RecipeProvider>
      <AppContent />
    </RecipeProvider>
  );
};

export default App;