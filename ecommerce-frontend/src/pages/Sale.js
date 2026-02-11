import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function Sale() {
  const [sortBy, setSortBy] = useState('price-low');

  const saleProducts = [
    { id: 1, name: "Men's Performance T-Shirt", code: 'AT24-128', price: 649, originalPrice: 899, discount: 28, color: 'Navy Blue', image: '👕' },
    { id: 2, name: "Round Neck Active T-Shirt", code: 'AT24-178', price: 439, originalPrice: 599, discount: 27, color: 'Black', image: '👕' },
    { id: 6, name: "Graphic Active T-Shirt", code: 'AT24-183', price: 399, originalPrice: 549, discount: 27, color: 'Pink', image: '👕' },
    { id: 7, name: "Men's Tank Top", code: 'AV24-209', price: 289, originalPrice: 399, discount: 28, color: 'Black', image: '🩱' },
    { id: 9, name: "Men's Shorts", code: 'AS24-150', price: 499, originalPrice: 699, discount: 29, color: 'Black', image: '🩳' },
    { id: 13, name: "Women's Crop Top", code: 'AC24-501', price: 449, originalPrice: 599, discount: 25, color: 'Black', image: '👕' },
    { id: 14, name: "Women's Sports Bra", code: 'AS24-502', price: 599, originalPrice: 799, discount: 25, color: 'Pink', image: '🩱' },
    { id: 18, name: "Kids T-Shirt", code: 'AK24-101', price: 249, originalPrice: 349, discount: 29, color: 'Blue', image: '👕' },
    { id: 26, name: "Sports Cap", code: 'AC24-201', price: 199, originalPrice: 299, discount: 33, color: 'Black', image: '🧢' },
    { id: 28, name: "Neck Gaiter", code: 'AC24-203', price: 129, originalPrice: 199, discount: 35, color: 'Black', image: '🧣' },
  ];

  const sortedProducts = [...saleProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'discount') return b.discount - a.discount;
    return 0;
  });

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>🎉 Sale & Discounts</h1>
        <p>Get amazing deals on selected items</p>
      </div>

      <div className="category-content">
        <aside className="category-sidebar">
          <h3>Sort By</h3>
          <div className="filter-group">
            <button 
              className={`filter-btn ${sortBy === 'price-low' ? 'active' : ''}`}
              onClick={() => setSortBy('price-low')}
            >
              Price: Low to High
            </button>
            <button 
              className={`filter-btn ${sortBy === 'price-high' ? 'active' : ''}`}
              onClick={() => setSortBy('price-high')}
            >
              Price: High to Low
            </button>
            <button 
              className={`filter-btn ${sortBy === 'discount' ? 'active' : ''}`}
              onClick={() => setSortBy('discount')}
            >
              Best Discounts
            </button>
          </div>
        </aside>

        <main className="category-products">
          <div className="products-grid">
            {sortedProducts.map(product => (
              <div key={product.id} className="product-card sale-card">
                <div className="discount-badge">{product.discount}% OFF</div>
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-code">{product.code}</p>
                  <p className="product-color">{product.color}</p>
                  <div className="price-section">
                    <span className="original-price">₹{product.originalPrice}</span>
                    <span className="price">₹{product.price}</span>
                  </div>
                  <button className="add-to-cart add-to-cart-sale">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
