import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            <h1>Y-MART</h1>
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/men" onClick={closeMenu}>Men</Link>
            <Link to="/women" onClick={closeMenu}>Women</Link>
            <Link to="/kids" onClick={closeMenu}>Kids</Link>
            <Link to="/accessories" onClick={closeMenu}>Accessories</Link>
            <Link to="/sale" onClick={closeMenu}>Sale</Link>
          </nav>

          <div className="header-icons">
            <button className="search-btn">🔍</button>
            <Link to="/signin" className="account-btn" onClick={closeMenu}>👤</Link>
            <button className="cart-btn">🛒 <span className="cart-count">0</span></button>
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
