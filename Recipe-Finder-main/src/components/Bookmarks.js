import React from 'react';
import { useRecipe } from '../context/RecipeContext';
import Preview from './Preview';
import icons from '../img/icons.svg';

const Bookmarks = ({ isOpen, onClose }) => {
  const { bookmarks } = useRecipe();

  if (!isOpen) return null;

  return (
    <div className="bookmarks">
      <button className="bookmarks__close" onClick={onClose}>
        <svg>
          <use href={`${icons}#icon-x`}></use>
        </svg>
      </button>
      <ul className="bookmarks__list">
        {bookmarks.length === 0 ? (
          <div className="message">
            <div>
              <svg>
                <use href={`${icons}#icon-smile`}></use>
              </svg>
            </div>
            <p>No bookmarks yet. Find a nice recipe and bookmark it :)</p>
          </div>
        ) : (
          bookmarks.map(bookmark => (
            <Preview key={bookmark.id} recipe={bookmark} />
          ))
        )}
      </ul>
    </div>
  );
};

export default Bookmarks;