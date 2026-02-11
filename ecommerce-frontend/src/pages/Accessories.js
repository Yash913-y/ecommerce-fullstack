import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function Accessories() {
  const [category, setCategory] = useState('all');

  const products = [
    { id: 26, name: "Sports Cap", code: 'AC24-201', price: 299, color: 'Black', category: 'caps', image: '🧢' },
    { id: 27, name: "Sports Bag", code: 'AC24-202', price: 1299, color: 'Navy Blue', category: 'bags', image: '👜' },
    { id: 28, name: "Neck Gaiter", code: 'AC24-203', price: 199, color: 'Black', category: 'neck-gaiters', image: '🧣' },
    { id: 29, name: "Gym Gloves", code: 'AC24-204', price: 399, color: 'Black', category: 'gloves', image: '🧤' },
    { id: 30, name: "Sports Socks (3-Pack)", code: 'AC24-205', price: 349, color: 'Multi-color', category: 'socks', image: '🧦' },
    { id: 31, name: "Performance Headband", code: 'AC24-206', price: 149, color: 'Black', category: 'headbands', image: '👤' },
    { id: 32, name: "Water Bottle", code: 'AC24-207', price: 499, color: 'Navy Blue', category: 'bottles', image: '🍶' },
    { id: 33, name: "Wristbands (Pair)", code: 'AC24-208', price: 249, color: 'Pink', category: 'wristbands', image: '⌚' },
  ];

  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Accessories</h1>
        <p>Complete your workout with our premium accessories</p>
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
              className={`filter-btn ${category === 'caps' ? 'active' : ''}`}
              onClick={() => setCategory('caps')}
            >
              Caps
            </button>
            <button 
              className={`filter-btn ${category === 'bags' ? 'active' : ''}`}
              onClick={() => setCategory('bags')}
            >
              Bags
            </button>
            <button 
              className={`filter-btn ${category === 'neck-gaiters' ? 'active' : ''}`}
              onClick={() => setCategory('neck-gaiters')}
            >
              Neck Gaiters
            </button>
            <button 
              className={`filter-btn ${category === 'gloves' ? 'active' : ''}`}
              onClick={() => setCategory('gloves')}
            >
              Gloves
            </button>
            <button 
              className={`filter-btn ${category === 'socks' ? 'active' : ''}`}
              onClick={() => setCategory('socks')}
            >
              Socks
            </button>
            <button 
              className={`filter-btn ${category === 'bottles' ? 'active' : ''}`}
              onClick={() => setCategory('bottles')}
            >
              Water Bottles
            </button>
            <button 
              className={`filter-btn ${category === 'wristbands' ? 'active' : ''}`}
              onClick={() => setCategory('wristbands')}
            >
              Wristbands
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
