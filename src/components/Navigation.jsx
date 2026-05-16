import React from 'react';
import './Navigation.css';

export default function Navigation({ categories, selectedCategory, onSelectCategory }) {
  return (
    <nav className="navigation">
      <div className="nav-container">
        {categories.map((category) => (
          <button
            key={category}
            className={`nav-link ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
}
