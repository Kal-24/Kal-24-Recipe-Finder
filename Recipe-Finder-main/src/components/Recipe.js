import React, { useState, useEffect } from 'react';
import { useRecipe } from '../context/RecipeContext';
import { Fraction } from 'fraction.js';
import icons from '../img/icons.svg';

const Recipe = () => {
  const { 
    recipe, 
    loading, 
    error, 
    updateServings, 
    addBookmark, 
    removeBookmark 
  } = useRecipe();
  const [servings, setServings] = useState(4);

  useEffect(() => {
    if (recipe.servings) {
      setServings(recipe.servings);
    }
  }, [recipe.servings]);

  const handleServingsChange = (newServings) => {
    if (newServings < 1) return;
    setServings(newServings);
    updateServings(newServings);
  };

  const handleBookmarkToggle = () => {
    if (recipe.bookmarked) {
      removeBookmark(recipe.id);
    } else {
      addBookmark(recipe);
    }
  };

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

  if (!recipe.id) {
    return (
      <div className="message">
        <div>
          <svg>
            <use href={`${icons}#icon-smile`}></use>
          </svg>
        </div>
        <p>Start by selecting a recipe</p>
      </div>
    );
  }

  return (
    <div className="recipe">
      <figure className="recipe__fig">
        <img src={recipe.image} alt={recipe.title} />
        <h1 className="recipe__title">
          <span>{recipe.title}</span>
        </h1>
      </figure>

      <div className="recipe__details">
        <div className="recipe__info">
          <svg className="recipe__info-icon">
            <use href={`${icons}#icon-clock`}></use>
          </svg>
          <span className="recipe__info-data recipe__info-data--minutes">
            {recipe.cookingTime}
          </span>
          <span className="recipe__info-text">minutes</span>
        </div>
        <div className="recipe__info">
          <svg className="recipe__info-icon">
            <use href={`${icons}#icon-users`}></use>
          </svg>
          <span className="recipe__info-data recipe__info-data--people">
            {recipe.servings}
          </span>
          <span className="recipe__info-text">servings</span>

          <div className="recipe__info-buttons">
            <button
              className="btn--tiny btn--increase-servings"
              onClick={() => handleServingsChange(servings - 1)}
            >
              <svg>
                <use href={`${icons}#icon-minus-circle`}></use>
              </svg>
            </button>
            <button
              className="btn--tiny btn--increase-servings"
              onClick={() => handleServingsChange(servings + 1)}
            >
              <svg>
                <use href={`${icons}#icon-plus-circle`}></use>
              </svg>
            </button>
          </div>
        </div>

        <div className="recipe__user-generated">
          <svg>
            <use href={`${icons}#icon-user`}></use>
          </svg>
        </div>
        <button
          className="btn--round btn--bookmark"
          onClick={handleBookmarkToggle}
        >
          <svg className="">
            <use href={`${icons}#icon-bookmark-fill`}></use>
          </svg>
        </button>
      </div>

      <div className="recipe__ingredients">
        <h2 className="heading--2">Recipe ingredients</h2>
        <ul className="recipe__ingredient-list">
          {recipe.ingredients?.map((ingredient, index) => (
            <li key={index} className="recipe__ingredient">
              <svg className="recipe__icon">
                <use href={`${icons}#icon-check`}></use>
              </svg>
              <div className="recipe__quantity">
                {ingredient.quantity ? new Fraction(ingredient.quantity).toString() : ''}
              </div>
              <div className="recipe__description">
                <span className="recipe__unit">{ingredient.unit}</span>
                {ingredient.description}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="recipe__directions">
        <h2 className="heading--2">How to cook it</h2>
        <p className="recipe__directions-text">
          This recipe was carefully designed and tested by{' '}
          <span className="recipe__publisher">{recipe.publisher}</span>. Please check out
          directions at their website.
        </p>
        <a
          className="btn--small recipe__btn"
          href={recipe.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Directions</span>
          <svg className="search__icon">
            <use href={`${icons}#icon-arrow-right`}></use>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Recipe;