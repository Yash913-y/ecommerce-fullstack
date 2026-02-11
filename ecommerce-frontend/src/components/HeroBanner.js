import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HeroBanner.css';

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-content">
        <h1>Performance Wear That Performs</h1>
        <p>Premium sportswear designed for comfort and style</p>
        <Link to="/shop" className="cta-button">SHOP NOW</Link>
      </div>
    </section>
  );
}
