import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { API_URL, RES_PER_PAGE, KEY } from '../js/config';
import { AJAX } from '../js/helper';

const RecipeContext = createContext();

const initialState = {
  recipe: {},
  search: {
    query: '',
    results: [],
    page: 1,
    resultsPerPage: RES_PER_PAGE,
  },
  bookmarks: [],
  loading: false,
  error: null,
};

const recipeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_RECIPE':
      return { 
        ...state, 
        recipe: action.payload, 
        loading: false,
        error: null 
      };
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        search: {
          ...state.search,
          query: action.payload.query,
          results: action.payload.results,
          page: 1,
        },
        loading: false,
        error: null,
      };
    case 'SET_SEARCH_PAGE':
      return {
        ...state,
        search: {
          ...state.search,
          page: action.payload,
        },
      };
    case 'UPDATE_SERVINGS':
      return {
        ...state,
        recipe: {
          ...state.recipe,
          servings: action.payload,
          ingredients: state.recipe.ingredients.map(ing => ({
            ...ing,
            quantity: (ing.quantity * action.payload) / state.recipe.servings,
          })),
        },
      };
    case 'ADD_BOOKMARK':
      return {
        ...state,
        bookmarks: [...state.bookmarks, action.payload],
        recipe: {
          ...state.recipe,
          bookmarked: true,
        },
      };
    case 'REMOVE_BOOKMARK':
      return {
        ...state,
        bookmarks: state.bookmarks.filter(bookmark => bookmark.id !== action.payload),
        recipe: {
          ...state.recipe,
          bookmarked: false,
        },
      };
    case 'SET_BOOKMARKS':
      return {
        ...state,
        bookmarks: action.payload,
      };
    default:
      return state;
  }
};

const createRecipeObject = (data) => {
  const { recipe } = data.data;
  return {
    id: recipe.id,
    title: recipe.title,
    publisher: recipe.publisher,
    sourceUrl: recipe.source_url,
    image: recipe.image_url,
    servings: recipe.servings,
    cookingTime: recipe.cooking_time,
    ingredients: recipe.ingredients,
    ...(recipe.key && { key: recipe.key }),
  };
};

export const RecipeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(recipeReducer, initialState);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    const storage = localStorage.getItem('bookmarks');
    if (storage) {
      dispatch({ type: 'SET_BOOKMARKS', payload: JSON.parse(storage) });
    }
  }, []);

  // Save bookmarks to localStorage whenever bookmarks change
  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
  }, [state.bookmarks]);

  const loadRecipe = useCallback(async (id) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await AJAX(`${API_URL}/${id}?key=${KEY}`);
      const recipe = createRecipeObject(data);
      
      // Check if recipe is bookmarked
      const isBookmarked = state.bookmarks.some(bookmark => bookmark.id === id);
      recipe.bookmarked = isBookmarked;
      
      dispatch({ type: 'SET_RECIPE', payload: recipe });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, [state.bookmarks]);

  const loadSearchResults = useCallback(async (query) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await AJAX(`${API_URL}?search=${query}&key=${KEY}`);
      const results = data.data.recipes.map(rec => ({
        id: rec.id,
        title: rec.title,
        publisher: rec.publisher,
        image: rec.image_url,
        ...(rec.key && { key: rec.key }),
      }));
      
      dispatch({ 
        type: 'SET_SEARCH_RESULTS', 
        payload: { query, results } 
      });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, []);

  const getSearchResultsPage = (page = state.search.page) => {
    const start = (page - 1) * state.search.resultsPerPage;
    const end = page * state.search.resultsPerPage;
    return state.search.results.slice(start, end);
  };

  const setSearchPage = (page) => {
    dispatch({ type: 'SET_SEARCH_PAGE', payload: page });
  };

  const updateServings = (newServings) => {
    dispatch({ type: 'UPDATE_SERVINGS', payload: newServings });
  };

  const addBookmark = (recipe) => {
    dispatch({ type: 'ADD_BOOKMARK', payload: recipe });
  };

  const removeBookmark = (id) => {
    dispatch({ type: 'REMOVE_BOOKMARK', payload: id });
  };

  const uploadRecipe = async (newRecipe) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const ingredients = Object.entries(newRecipe)
        .filter(entry => entry[0].startsWith('ingredient') && entry[1] !== '')
        .map(ing => {
          const ingArr = ing[1].replaceAll(' ', '').split(',');
          if (ingArr.length !== 3) {
            throw new Error('Wrong ingredient format! Please use the correct format :)');
          }
          const [quantity, unit, description] = ingArr;
          return { quantity: quantity ? +quantity : null, unit, description };
        });

      const recipe = {
        title: newRecipe.title,
        source_url: newRecipe.sourceUrl,
        image_url: newRecipe.image,
        publisher: newRecipe.publisher,
        cooking_time: +newRecipe.cookingTime,
        servings: +newRecipe.servings,
        ingredients,
      };

      const data = await AJAX(`${API_URL}?key=${KEY}`, recipe);
      const createdRecipe = createRecipeObject(data);
      createdRecipe.bookmarked = true;
      
      dispatch({ type: 'SET_RECIPE', payload: createdRecipe });
      dispatch({ type: 'ADD_BOOKMARK', payload: createdRecipe });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  const value = {
    ...state,
    loadRecipe,
    loadSearchResults,
    getSearchResultsPage,
    setSearchPage,
    updateServings,
    addBookmark,
    removeBookmark,
    uploadRecipe,
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipe = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipe must be used within a RecipeProvider');
  }
  return context;
};