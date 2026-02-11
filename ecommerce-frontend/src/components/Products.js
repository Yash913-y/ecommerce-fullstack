import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import '../styles/Products.css';

// Mock data with reliable placeholder images
const mockProducts = [
    {
      id: 1,
      name: "Men's Performance T-Shirt",
      code: 'AT24-128',
      price: 649,
      color: 'Navy Blue',
      image: 'https://dummyimage.com/400x500/667eea/ffffff&text=M+T-Shirt',
      category: 'trending'
    },
    {
      id: 2,
      name: "Round Neck Active T-Shirt",
      code: 'AT24-178',
      price: 439,
      color: 'Black',
      image: 'https://dummyimage.com/400x500/1a1a1a/ffffff&text=T-Shirt',
      category: 'trending'
    },
    {
      id: 3,
      name: "Men's Graphic T-Shirt",
      code: 'AT24-110',
      price: 499,
      color: 'Charcoal',
      image: 'https://dummyimage.com/400x500/333333/ffffff&text=Graphic',
      category: 'trending'
    },
    {
      id: 4,
      name: "Women's Legging",
      code: 'AL24-506',
      price: 775,
      color: 'Navy Blue',
      image: 'https://dummyimage.com/400x500/FF6B9D/ffffff&text=Legging',
      category: 'bestseller'
    },
    {
      id: 5,
      name: "Women's Legging",
      code: 'AL24-509',
      price: 775,
      color: 'Black',
      image: 'https://dummyimage.com/400x500/2a2a2a/ffffff&text=Legging',
      category: 'bestseller'
    },
    {
      id: 6,
      name: "Graphic Active T-Shirt",
      code: 'AT24-183',
      price: 399,
      color: 'Pink',
      image: 'https://dummyimage.com/400x500/ff69b4/ffffff&text=Pink+Tee',
      category: 'bestseller'
    },
    {
      id: 7,
      name: "Men's Tank Top",
      code: 'AV24-209',
      price: 289,
      color: 'Black',
      image: 'https://dummyimage.com/400x500/1a1a1a/ffffff&text=Tank',
      category: 'trending'
    },
    {
      id: 8,
      name: "Active Printed T-Shirt",
      code: 'AT24-180',
      price: 549,
      color: 'Purple',
      image: 'https://dummyimage.com/400x500/764ba2/ffffff&text=Purple',
      category: 'bestseller'
    }
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productsAPI.getAll();
        setProducts(response.data || response);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Using local data - backend not available');
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const trendingProducts = products.filter(p => p.category === 'trending');
  const bestsellerProducts = products.filter(p => p.category === 'bestseller');

  if (loading) {
    return <div className="products-section"><div className="container">Loading products...</div></div>;
  }

  return (
    <>
      {error && <div style={{padding: '10px', background: '#fff3cd', margin: '10px'}}>{error}</div>}
      
      <section className="products-section" id="trending">
        <div className="container">
          <div className="section-header">
            <h2>Trending Now</h2>
            <Link to="/shop" className="view-all">View All →</Link>
          </div>
          <div className="products-grid">
            {trendingProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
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
        </div>
      </section>

      <section className="products-section" id="bestsellers">
        <div className="container">
          <div className="section-header">
            <h2>Best Sellers</h2>
            <Link to="/shop" className="view-all">View All →</Link>
          </div>
          <div className="products-grid">
            {bestsellerProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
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
        </div>
      </section>
    </>
  );
}
