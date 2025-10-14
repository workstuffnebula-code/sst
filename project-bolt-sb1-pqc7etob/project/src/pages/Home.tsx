import React from 'react';
import Carousel from '../components/Carousel';
import Features from '../components/Features';
import ContentShowcase from '../components/ContentShowcase';
import Pricing from '../components/Pricing';

export default function Home() {
  return (
    <div>
      <Carousel />
      <Features />
      <ContentShowcase />
      <Pricing />
    </div>
  );
}
