import React, { useState, useEffect, useCallback } from 'react';
import Icon from './AppIcon';

const ImageSlider = ({ 
  images = [], 
  autoPlay = true, 
  autoPlayInterval = 5000,
  showArrows = true,
  showDots = true,
  className = "",
  overlay = true,
  children 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState([]);

  // Load images
  useEffect(() => {
    if (images.length > 0) {
      setIsLoading(true);
      setLoadedImages(images);
      setIsLoading(false);
    } else {
      setLoadedImages([]);
      setIsLoading(false);
    }
  }, [images]);

  // Auto-play
  useEffect(() => {
    if (!autoPlay || loadedImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === loadedImages.length - 1 ? 0 : prevIndex + 1
      );
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, loadedImages.length]);

  // Navigation callbacks
  const goToPrevious = useCallback(() => {
    setCurrentIndex(currentIndex === 0 ? loadedImages.length - 1 : currentIndex - 1);
  }, [currentIndex, loadedImages.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex(currentIndex === loadedImages.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, loadedImages.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [goToPrevious, goToNext]);

  if (isLoading || loadedImages.length === 0) {
    return (
      <div className={`relative w-full h-[60vh] md:h-[80vh] lg:h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 ${className}`}>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-text-secondary">Loading images...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-[62vh] md:h-[80vh] lg:h-[95vh] overflow-hidden ${className}`}>
      {/* Image Container */}
      <div className="absolute inset-0 w-full h-full">
        {loadedImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={image}
              alt={`Painting showcase ${index + 1}`}
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
              onLoad={() => console.log(`✅ Image ${index + 1} loaded:`, image)}
              onError={(e) => console.error(`❌ Image ${index + 1} failed to load:`, image, e)}
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-black/30 bg-gradient-to-br from-black/20 via-transparent to-black/40" />
      )}

      {/* Navigation Arrows */}
      {showArrows && loadedImages.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 group"
            aria-label="Previous image"
          >
            <Icon name="ChevronLeft" size={24} className="group-hover:scale-110 transition-transform" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 group"
            aria-label="Next image"
          >
            <Icon name="ChevronRight" size={24} className="group-hover:scale-110 transition-transform" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && loadedImages.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {loadedImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Content Overlay */}
      {children && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative z-30 w-full">
            {children}
          </div>
        </div>
      )}

      {/* Progress Bar */}
      {autoPlay && loadedImages.length > 1 && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
          <div 
            className="h-full bg-white transition-all duration-100 ease-linear"
            style={{
              width: `${((currentIndex + 1) / loadedImages.length) * 100}%`
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
