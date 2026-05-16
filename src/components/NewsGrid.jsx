import React, { useState } from 'react';
import NewsCard from './NewsCard';
import './NewsGrid.css';

export default function NewsGrid({ articles }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  if (selectedArticle) {
    return (
      <div className="article-detail">
        <button className="back-btn" onClick={() => setSelectedArticle(null)}>← Orqaga</button>
        <article className="article-content">
          <img src={selectedArticle.image} alt={selectedArticle.title} className="detail-image" />
          <h1>{selectedArticle.title}</h1>
          <div className="article-meta">
            <span className="date">{new Date(selectedArticle.date).toLocaleDateString('uz-UZ')}</span>
            <span className="author">Muallif: {selectedArticle.author}</span>
            <span className="category">{selectedArticle.category}</span>
          </div>
          <p className="article-text">{selectedArticle.content}</p>
        </article>
      </div>
    );
  }

  return (
    <div className="news-grid">
      {articles.length > 0 ? (
        articles.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            onSelect={() => setSelectedArticle(article)}
          />
        ))
      ) : (
        <div className="no-articles">
          <p>Hech qanday yangilik topilmadi 😔</p>
        </div>
      )}
    </div>
  );
}
