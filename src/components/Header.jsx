import React, { useState } from 'react';
import './Header.css';

export default function Header({ onSearch }) {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <h1 className="logo">📰 KUN.YANGILIKLAR</h1>
          <p className="tagline">O'zbekistonda eng oxirgi yangiliklar</p>
        </div>
        
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="Yangilik qidirish..."
            value={searchInput}
            onChange={handleSearchChange}
          />
          <button className="search-btn">🔍</button>
        </div>
      </div>
    </header>
  );
}
