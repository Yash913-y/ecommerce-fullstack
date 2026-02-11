import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function Kids() {
  const [category, setCategory] = useState('all');

  const products = [
    { id: 18, name: "Kids T-Shirt", code: 'AK24-101', price: 349, color: 'Blue', category: 't-shirts', image: '👕' },
    { id: 19, name: "Kids Shorts", code: 'AK24-102', price: 299, color: 'Navy Blue', category: 'shorts', image: '🩳' },
    { id: 20, name: "Kids Joggers", code: 'AK24-103', price: 449, color: 'Black', category: 'joggers', image: '🩳' },
    { id: 21, name: "Kids Active Top", code: 'AK24-104', price: 379, color: 'Red', category: 't-shirts', image: '👕' },
    { id: 22, name: "Kids Leggings", code: 'AK24-105', price: 429, color: 'Pink', category: 'leggings', image: '🩳' },
    { id: 23, name: "Kids Hoodie", code: 'AK24-106', price: 699, color: 'Blue', category: 'hoodies', image: '🧥' },
    { id: 24, name: "Kids Track Suit", code: 'AK24-107', price: 899, color: 'Navy Blue', category: 'track-suits', image: '🧥' },
    { id: 25, name: "Kids Jacket", code: 'AK24-108', price: 749, color: 'Black', category: 'jackets', image: '🧥' },
  ];

  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Kids Collection</h1>
        <p>Comfortable and durable activewear for kids</p>
      </div>

      <div className="category-content">
        <aside className="category-sidebar">
          <h3>Categories</h3>
          <div className="filter-group">
            <button 
              className={`filter-btn ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All Products
            </button>
            <button 
              className={`filter-btn ${category === 't-shirts' ? 'active' : ''}`}
              onClick={() => setCategory('t-shirts')}
            >
              T-Shirts
            </button>
            <button 
              className={`filter-btn ${category === 'shorts' ? 'active' : ''}`}
              onClick={() => setCategory('shorts')}
            >
              Shorts
            </button>
            <button 
              className={`filter-btn ${category === 'leggings' ? 'active' : ''}`}
              onClick={() => setCategory('leggings')}
            >
              Leggings
            </button>
            <button 
              className={`filter-btn ${category === 'joggers' ? 'active' : ''}`}
              onClick={() => setCategory('joggers')}
            >
              Joggers
            </button>
            <button 
              className={`filter-btn ${category === 'hoodies' ? 'active' : ''}`}
              onClick={() => setCategory('hoodies')}
            >
              Hoodies
            </button>
            <button 
              className={`filter-btn ${category === 'track-suits' ? 'active' : ''}`}
              onClick={() => setCategory('track-suits')}
            >
              Track Suits
            </button>
            <button 
              className={`filter-btn ${category === 'jackets' ? 'active' : ''}`}
              onClick={() => setCategory('jackets')}
            >
              Jackets
            </button>
          </div>
        </aside>

        <main className="category-products">
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-code">{product.code}</p>
                  <p className="product-color">{product.color}</p>
                  <div className="product-footer">
                    <span className="price">₹{product.price}</span>
                    <button className="add-to-cart">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
