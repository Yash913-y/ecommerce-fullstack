import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function Women() {
  const [category, setCategory] = useState('all');

  const products = [
    { id: 4, name: "Women's Legging", code: 'AL24-506', price: 775, color: 'Navy Blue', category: 'leggings', image: '🩳' },
    { id: 5, name: "Women's Legging", code: 'AL24-509', price: 775, color: 'Black', category: 'leggings', image: '🩳' },
    { id: 6, name: "Graphic Active T-Shirt", code: 'AT24-183', price: 399, color: 'Pink', category: 't-shirts', image: '👕' },
    { id: 13, name: "Women's Crop Top", code: 'AC24-501', price: 549, color: 'Black', category: 'crop-tops', image: '👕' },
    { id: 14, name: "Women's Sports Bra", code: 'AS24-502', price: 699, color: 'Pink', category: 'crop-tops', image: '🩱' },
    { id: 15, name: "Women's Shorts", code: 'AS24-503', price: 649, color: 'Black', category: 'shorts', image: '🩳' },
    { id: 16, name: "Women's Joggers", code: 'AJ24-504', price: 849, color: 'Navy Blue', category: 'joggers', image: '🩳' },
    { id: 17, name: "Women's Hoodie", code: 'AH24-505', price: 1099, color: 'Pink', category: 'hoodies', image: '🧥' },
  ];

  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Women's Collection</h1>
        <p>Stylish and comfortable activewear for women</p>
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
              className={`filter-btn ${category === 'leggings' ? 'active' : ''}`}
              onClick={() => setCategory('leggings')}
            >
              Leggings
            </button>
            <button 
              className={`filter-btn ${category === 't-shirts' ? 'active' : ''}`}
              onClick={() => setCategory('t-shirts')}
            >
              T-Shirts
            </button>
            <button 
              className={`filter-btn ${category === 'crop-tops' ? 'active' : ''}`}
              onClick={() => setCategory('crop-tops')}
            >
              Crop Tops & Sports Bra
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
              className={`filter-btn ${category === 'hoodies' ? 'active' : ''}`}
              onClick={() => setCategory('hoodies')}
            >
              Hoodies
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
