import React from 'react';

const Preview = ({ recipe }) => {
  const handleClick = () => {
    window.location.hash = recipe.id;
  };

  return (
    <li className="preview" onClick={handleClick}>
      <a className="preview__link" href={`#${recipe.id}`}>
        <figure className="preview__fig">
          <img src={recipe.image} alt={recipe.title} />
        </figure>
        <div className="preview__data">
          <h4 className="preview__title">{recipe.title}</h4>
          <p className="preview__publisher">{recipe.publisher}</p>
        </div>
      </a>
    </li>
  );
};

export default Preview;