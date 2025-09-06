import React, { useState } from 'react';
import { useRecipe } from '../context/RecipeContext';
import icons from '../img/icons.svg';

const AddRecipe = ({ isOpen, onClose }) => {
  const { uploadRecipe, loading, error } = useRecipe();
  const [formData, setFormData] = useState({
    title: '',
    sourceUrl: '',
    image: '',
    publisher: '',
    cookingTime: '',
    servings: '',
    ingredients: ['', '', '', '', '', '']
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleIngredientChange = (index, value) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.map((ing, i) => i === index ? value : ing)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newRecipe = {
      title: formData.title,
      sourceUrl: formData.sourceUrl,
      image: formData.image,
      publisher: formData.publisher,
      cookingTime: formData.cookingTime,
      servings: formData.servings,
      ...formData.ingredients.reduce((acc, ing, index) => {
        if (ing.trim()) {
          acc[`ingredient${index + 1}`] = ing;
        }
        return acc;
      }, {})
    };

    try {
      await uploadRecipe(newRecipe);
      onClose();
      setFormData({
        title: '',
        sourceUrl: '',
        image: '',
        publisher: '',
        cookingTime: '',
        servings: '',
        ingredients: ['', '', '', '', '', '']
      });
    } catch (err) {
      console.error('Error uploading recipe:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="overlay">
      <div className="add-recipe-window">
        <button className="btn--close-modal" onClick={onClose}>
          &times;
        </button>
        <h2 className="heading--2">Add a new recipe</h2>
        
        <form className="upload" onSubmit={handleSubmit}>
          <div className="upload__column">
                <h3 className="upload__heading">Recipe data</h3>
                <label>Title</label>
                <input
                  required
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
                <label>URL</label>
                <input
                  required
                  name="sourceUrl"
                  type="url"
                  value={formData.sourceUrl}
                  onChange={(e) => handleInputChange('sourceUrl', e.target.value)}
                />
                <label>Image URL</label>
                <input
                  required
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) => handleInputChange('image', e.target.value)}
                />
                <label>Publisher</label>
                <input
                  required
                  name="publisher"
                  type="text"
                  value={formData.publisher}
                  onChange={(e) => handleInputChange('publisher', e.target.value)}
                />
                <label>Prep time</label>
                <input
                  required
                  name="cookingTime"
                  type="number"
                  value={formData.cookingTime}
                  onChange={(e) => handleInputChange('cookingTime', e.target.value)}
                />
                <label>Servings</label>
                <input
                  required
                  name="servings"
                  type="number"
                  value={formData.servings}
                  onChange={(e) => handleInputChange('servings', e.target.value)}
                />
              </div>

              <div className="upload__column">
                <h3 className="upload__heading">Ingredients</h3>
                <label>Ingredient 1</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[0]}
                  onChange={(e) => handleIngredientChange(0, e.target.value)}
                />
                <label>Ingredient 2</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[1]}
                  onChange={(e) => handleIngredientChange(1, e.target.value)}
                />
                <label>Ingredient 3</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[2]}
                  onChange={(e) => handleIngredientChange(2, e.target.value)}
                />
                <label>Ingredient 4</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[3]}
                  onChange={(e) => handleIngredientChange(3, e.target.value)}
                />
                <label>Ingredient 5</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[4]}
                  onChange={(e) => handleIngredientChange(4, e.target.value)}
                />
                <label>Ingredient 6</label>
                <input
                  type="text"
                  placeholder="Format: 'Quantity,Unit,Description'"
                  value={formData.ingredients[5]}
                  onChange={(e) => handleIngredientChange(5, e.target.value)}
                />
              </div>

              <button className="btn upload__btn" type="submit" disabled={loading}>
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </form>

            {error && (
              <div className="error">
                <p>{error}</p>
              </div>
            )}
          </div>
        </div>
   
  );
};

export default AddRecipe;