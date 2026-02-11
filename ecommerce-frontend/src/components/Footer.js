import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Products</h4>
            <ul>
              <li><Link to="/men">Men Clothing</Link></li>
              <li><Link to="/women">Women Clothing</Link></li>
              <li><Link to="/kids">Kids Clothing</Link></li>
              <li><Link to="/accessories">Accessories</Link></li>
              <li><Link to="/sale">Sale</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>About Y-MART</h4>
            <ul>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#quality">Quality Control</a></li>
              <li><a href="#production">Production Unit</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#community">Y-MART Community</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer Support</h4>
            <ul>
              <li><a href="#faq">FAQ's</a></li>
              <li><a href="#shipping">Shipping & Returns</a></li>
              <li><a href="#sizing">Sizing Guide</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect With Us</h4>
            <div className="social-links">
              <a href="#facebook" className="social-icon">f</a>
              <a href="#instagram" className="social-icon">📷</a>
              <a href="#twitter" className="social-icon">𝕏</a>
              <a href="#youtube" className="social-icon">▶️</a>
            </div>
            <div className="contact-info">
              <p><strong>Phone:</strong> +91 8839242925</p>
              <p><strong>Address:</strong> Krishna Avenue,<br />Indore-452015, Madhya Pradesh, India</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Agon Sports. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
          <a href="#disclaimer">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
