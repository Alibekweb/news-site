import React from 'react';
import './Sidebar.css';

export default function Sidebar() {
  const trendingNews = [
    { id: 1, title: "O'zbekiston va Qirg'iziston chegara muzokarasi" },
    { id: 2, title: "Yangi investitsion loyihalar e'lon qilindi" },
    { id: 3, title: "Tashkent shahri yangi layihalarni boshladi" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-widget">
        <h3>🔥 Trend yangiliklar</h3>
        <ul className="trending-list">
          {trendingNews.map((news) => (
            <li key={news.id}>
              <a href="#trending">{news.title}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-widget">
        <h3>📢 E'lonlar</h3>
        <div className="advertisement">
          <p>Reklama joyiga o'z e'loningizni joylang!</p>
          <button>Batafsil →</button>
        </div>
      </div>

      <div className="sidebar-widget">
        <h3>💌 Yangiliklar obunasi</h3>
        <form className="subscribe-form">
          <input type="email" placeholder="Email manzil..." required />
          <button type="submit">Obuna bo'l</button>
        </form>
      </div>
    </aside>
  );
}
