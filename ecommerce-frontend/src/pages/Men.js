import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function Men() {
  const [category, setCategory] = useState('all');

  const products = [
    { id: 1, name: "Men's Performance T-Shirt", code: 'AT24-128', price: 649, color: 'Navy Blue', category: 't-shirts', image: '👕' },
    { id: 2, name: "Round Neck Active T-Shirt", code: 'AT24-178', price: 439, color: 'Black', category: 't-shirts', image: '👕' },
    { id: 3, name: "Men's Graphic T-Shirt", code: 'AT24-110', price: 499, color: 'Charcoal', category: 't-shirts', image: '👕' },
    { id: 7, name: "Men's Tank Top", code: 'AV24-209', price: 289, color: 'Black', category: 'tank-tops', image: '🩱' },
    { id: 9, name: "Men's Shorts", code: 'AS24-150', price: 599, color: 'Black', category: 'shorts', image: '🩳' },
    { id: 10, name: "Men's Joggers", code: 'AJ24-201', price: 799, color: 'Navy Blue', category: 'joggers', image: '🩳' },
    { id: 11, name: "Men's Compression Wear", code: 'AC24-300', price: 899, color: 'Black', category: 'compression', image: '🩱' },
    { id: 12, name: "Men's Jacket", code: 'AJ24-400', price: 1299, color: 'Navy Blue', category: 'jackets', image: '🧥' },
  ];

  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Men's Collection</h1>
        <p>Premium performance wear for active men</p>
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
              className={`filter-btn ${category === 'tank-tops' ? 'active' : ''}`}
              onClick={() => setCategory('tank-tops')}
            >
              Tank Tops
            </button>
            <button 
              className={`filter-btn ${category === 'shorts' ? 'active' : ''}`}
              onClick={() => setCategory('shorts')}
            >
              Shorts
            </button>
            <button 
              className={`filter-btn ${category === 'joggers' ? 'active' : ''}`}
              onClick={() => setCategory('joggers')}
            >
              Joggers
            </button>
            <button 
              className={`filter-btn ${category === 'compression' ? 'active' : ''}`}
              onClick={() => setCategory('compression')}
            >
              Compression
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
