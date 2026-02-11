import React, { useState } from 'react';
import '../styles/Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <h2>Join the Y-MART Crew</h2>
        <p>Get 10% welcome discount and exclusive benefits</p>
        
        <form onSubmit={handleSubmit} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="join-btn">
            {submitted ? 'Subscribed! ✓' : 'Join Now'}
          </button>
        </form>

        {submitted && <p className="success-message">Thank you for subscribing!</p>}
      </div>
    </section>
  );
}
