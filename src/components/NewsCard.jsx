import React from 'react';
import './NewsCard.css';

export default function NewsCard({ article, onSelect }) {
  return (
    <div className="news-card" onClick={onSelect}>
      <div className="card-image">
        <img src={article.image} alt={article.title} />
        <span className="category-badge">{article.category}</span>
      </div>
      <div className="card-content">
        <h3>{article.title}</h3>
        <p className="description">{article.description}</p>
        <div className="card-footer">
          <span className="date">{new Date(article.date).toLocaleDateString('uz-UZ')}</span>
          <span className="read-more">O'qish →</span>
        </div>
      </div>
    </div>
  );
}
