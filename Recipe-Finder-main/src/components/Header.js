import React, { useState } from 'react';
import logo from '../img/logo.png';
import icons from '../img/icons.svg';

const Header = ({ onSearch, onAddRecipe, onBookmarks }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleAddRecipe = () => {
    onAddRecipe();
  };

  const handleBookmarks = () => {
    onBookmarks();
  };

  return (
    <header className="header">
      <img src={logo} alt="Logo" className="header__logo" />
      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search__field"
          placeholder="Search over 1,000,000 recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn search__btn" type="submit">
          <svg className="search__icon">
            <use href={`${icons}#icon-search`}></use>
          </svg>
          <span>Search</span>
        </button>
      </form>

      <nav className="nav">
        <ul className="nav__list">
          <li className="nav__item">
            <button className="nav__btn nav__btn--add-recipe" onClick={handleAddRecipe}>
              <svg className="nav__icon">
                <use href={`${icons}#icon-edit`}></use>
              </svg>
              <span>Add recipe</span>
            </button>
          </li>
          <li className="nav__item">
            <button className="nav__btn nav__btn--bookmarks" onClick={handleBookmarks}>
              <svg className="nav__icon">
                <use href={`${icons}#icon-bookmark`}></use>
              </svg>
              <span>Bookmarks</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;