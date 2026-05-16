import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Sayt haqida</h4>
          <p>KUN.YANGILIKLAR - O'zbekistonda eng yangi va ishonchli yangiliklar manba.</p>
        </div>

        <div className="footer-section">
          <h4>Kategoriyalar</h4>
          <ul>
            <li><a href="#siyosat">Siyosat</a></li>
            <li><a href="#iqtisodiyot">Iqtisodiyot</a></li>
            <li><a href="#texnologiya">Texnologiya</a></li>
            <li><a href="#sport">Sport</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Bog'lanish</h4>
          <ul>
            <li><a href="mailto:info@kunyangiliklar.uz">info@kunyangiliklar.uz</a></li>
            <li><a href="tel:+998901234567">+998 90 123 45 67</a></li>
            <li><a href="https://t.me/kunyangiliklar">Telegram</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Ijtimoiy tarmoqlar</h4>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">f</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">𝕏</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">📷</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 KUN.YANGILIKLAR. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
}
