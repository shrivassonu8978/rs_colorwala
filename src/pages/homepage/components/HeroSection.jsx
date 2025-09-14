import React from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ImageSlider from '../../../components/ImageSlider';

const HeroSection = () => {
  // Use static images directly - no async loading needed
  const images = [
    '/assets/homePageSlider/slider1.jpg',
    '/assets/homePageSlider/slider2.jpg',
    '/assets/homePageSlider/slider3.jpg',
    '/assets/homePageSlider/slider4.jpg',
    '/assets/homePageSlider/slider5.jpg'
  ];

  // Debug: Log the images being used
  console.log('HeroSection images:', images);

  return (
    <ImageSlider
      images={images}
      autoPlay={true}
      autoPlayInterval={5000}
      showArrows={true}
      showDots={true}
      overlay={true}

      className="relative"
    >
      {/* Content Overlay - Hidden on mobile, visible on tablet and desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center hidden md:block">
        <div className="space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
              <span className="block">Adding Colors,</span>
              <span className="block bg-gradient-to-r from-primary to-brand-orange bg-clip-text text-transparent drop-shadow-md">
                Adding Life
              </span>
            </h1>
            
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Painting service with top-quality work at prices that don't hurt your pocket.
            </p>
          </div>
        </div>
      </div>
    </ImageSlider>
  );
};

export default HeroSection;