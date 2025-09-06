import React from 'react';
import { useRecipe } from '../context/RecipeContext';
import icons from '../img/icons.svg';

const Pagination = () => {
  const { search, setSearchPage } = useRecipe();
  
  const numPages = Math.ceil(search.results.length / search.resultsPerPage);
  const currentPage = search.page;

  if (numPages <= 1) return null;

  const handlePageChange = (page) => {
    setSearchPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPageButton = (page, type) => {
    const isActive = page === currentPage;
    const isDisabled = type === 'prev' ? currentPage === 1 : currentPage === numPages;
    
    return (
      <button
        className={`btn--inline pagination__btn--${type} ${isActive ? 'pagination__btn--active' : ''}`}
        onClick={() => handlePageChange(page)}
        disabled={isDisabled}
      >
        {type === 'prev' ? (
          <>
            <svg className="search__icon">
              <use href={`${icons}#icon-arrow-left`}></use>
            </svg>
            <span>Page {page}</span>
          </>
        ) : (
          <>
            <span>Page {page}</span>
            <svg className="search__icon">
              <use href={`${icons}#icon-arrow-right`}></use>
            </svg>
          </>
        )}
      </button>
    );
  };

  return (
    <div className="pagination">
      {currentPage > 1 && renderPageButton(currentPage - 1, 'prev')}
      
      {numPages > 1 && (
        <p className="pagination__info">
          Page {currentPage} of {numPages}
        </p>
      )}
      
      {currentPage < numPages && renderPageButton(currentPage + 1, 'next')}
    </div>
  );
};

export default Pagination;