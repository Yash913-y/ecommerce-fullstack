import React, { useState } from 'react';
import '../styles/CategoryPage.css';

export default function ShopNow() {
  const [sortBy, setSortBy] = useState('featured');

  const allProducts = [
    { id: 1, name: "Men's Performance T-Shirt", code: 'AT24-128', price: 649, color: 'Navy Blue', category: 'men', image: '👕' },
    { id: 2, name: "Round Neck Active T-Shirt", code: 'AT24-178', price: 439, color: 'Black', category: 'men', image: '👕' },
    { id: 4, name: "Women's Legging", code: 'AL24-506', price: 775, color: 'Navy Blue', category: 'women', image: '🩳' },
    { id: 5, name: "Women's Legging", code: 'AL24-509', price: 775, color: 'Black', category: 'women', image: '🩳' },
    { id: 6, name: "Graphic Active T-Shirt", code: 'AT24-183', price: 399, color: 'Pink', category: 'women', image: '👕' },
    { id: 18, name: "Kids T-Shirt", code: 'AK24-101', price: 349, color: 'Blue', category: 'kids', image: '👕' },
    { id: 26, name: "Sports Cap", code: 'AC24-201', price: 299, color: 'Black', category: 'accessories', image: '🧢' },
    { id: 27, name: "Sports Bag", code: 'AC24-202', price: 1299, color: 'Navy Blue', category: 'accessories', image: '👜' },
    { id: 3, name: "Men's Graphic T-Shirt", code: 'AT24-110', price: 499, color: 'Charcoal', category: 'men', image: '👕' },
    { id: 7, name: "Men's Tank Top", code: 'AV24-209', price: 289, color: 'Black', category: 'men', image: '🩱' },
    { id: 13, name: "Women's Crop Top", code: 'AC24-501', price: 549, color: 'Black', category: 'women', image: '👕' },
    { id: 19, name: "Kids Shorts", code: 'AK24-102', price: 299, color: 'Navy Blue', category: 'kids', image: '🩳' },
  ];

  const sortedProducts = [...allProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>Shop All Products</h1>
        <p>Browse our complete collection</p>
      </div>

      <div className="category-content">
        <aside className="category-sidebar">
          <h3>Sort By</h3>
          <div className="filter-group">
            <button 
              className={`filter-btn ${sortBy === 'featured' ? 'active' : ''}`}
              onClick={() => setSortBy('featured')}
            >
              Featured
            </button>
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
          </div>
        </aside>

        <main className="category-products">
          <div className="products-grid">
            {sortedProducts.map(product => (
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
