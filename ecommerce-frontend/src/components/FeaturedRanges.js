import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/FeaturedRanges.css';

export default function FeaturedRanges() {
  const ranges = [
    {
      id: 1,
      title: "Men's Training Range",
      description: 'Everyone makes performance wear but AGON makes them better. This has a more substantial feel but is still super-soft and comfortable.',
      image: 'https://dummyimage.com/600x400/667eea/ffffff&text=Mens',
      color: '#003366',
      link: '/men'
    },
    {
      id: 2,
      title: "Women's Athleisure Range",
      description: 'We use breathable, sweat wicking materials to make sure your gym leggings have you covered, no matter what you\'re doing.',
      image: 'https://dummyimage.com/600x400/FF6B9D/ffffff&text=Womens',
      color: '#FF6B9D',
      link: '/women'
    },
    {
      id: 3,
      title: "Junior Everyday Active Range",
      description: 'Our Kids range is exclusive and keeps you ready for pretty much everything you do—it\'s light, comfy, and super-soft on the inside.',
      image: 'https://dummyimage.com/600x400/FFA500/ffffff&text=Kids',
      color: '#FFA500',
      link: '/kids'
    }
  ];

  return (
    <section className="featured-ranges">
      <div className="container">
        <h2>Featured Collections</h2>
        <div className="ranges-grid">
          {ranges.map(range => (
            <div key={range.id} className="range-card" style={{ borderTopColor: range.color }}>
              <div className="range-image">
                <img src={range.image} alt={range.title} loading="lazy" />
              </div>
              <h3>{range.title}</h3>
              <p>{range.description}</p>
              <Link to={range.link} className="show-btn">View Collection →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
