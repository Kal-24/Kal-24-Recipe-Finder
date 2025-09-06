import React from 'react';
import { useRecipe } from '../context/RecipeContext';
import Preview from './Preview';
import icons from '../img/icons.svg';

const SearchResults = () => {
  const { search, getSearchResultsPage, loading, error } = useRecipe();
  const results = getSearchResultsPage();

  if (loading) {
    return (
      <div className="spinner">
        <svg>
                      <use href={`${icons}#icon-loader`}></use>
        </svg>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <div>
          <svg>
            <use href={`${icons}#icon-alert-triangle`}></use>
          </svg>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  if (!search.query) {
    return (
      <p className="search-results__message">
        Start by searching for a recipe or an ingredient. Have fun!
      </p>
    );
  }

  if (results.length === 0) {
    return (
      <p className="search-results__message">
        No recipes found for your query! Please try again.
      </p>
    );
  }

  return (
    <ul className="search-results__list">
      {results.map(recipe => (
        <Preview key={recipe.id} recipe={recipe} />
      ))}
    </ul>
  );
};

export default SearchResults;