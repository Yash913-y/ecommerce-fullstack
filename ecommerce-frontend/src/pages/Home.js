import React from 'react';
import HeroBanner from '../components/HeroBanner';
import FeaturedRanges from '../components/FeaturedRanges';
import Products from '../components/Products';
import Newsletter from '../components/Newsletter';

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <FeaturedRanges />
      <Products />
      <Newsletter />
    </div>
  );
}
