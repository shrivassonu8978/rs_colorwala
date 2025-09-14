import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TransformationCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const transformations = [
    {
      id: 1,
      title: "Vir Savarkar heights",
      type: "Residential Interior",
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=600&fit=crop",
      description: "Complete color transformation from dated beige to sophisticated navy and gold accents",
      duration: "8 days",
      client: "The Johnson Family"
    },
    {
      id: 2,
      title: "Corporate Office Revitalization",
      type: "Commercial Project",
      beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
      description: "Professional workspace transformation with energizing colors to boost productivity",
      duration: "5 days",
      client: "TechStart Solutions"
    },
    {
      id: 3,
      title: "Victorian Home Exterior Revival",
      type: "Exterior Painting",
      beforeImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      description: "Historic home restoration with period-appropriate color palette and premium finishes",
      duration: "7 days",
      client: "Heritage Properties"
    },
    {
      id: 4,
      title: "Restaurant Ambiance Enhancement",
      type: "Specialty Project",
      beforeImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
      description: "Warm, inviting color scheme designed to enhance dining experience and atmosphere",
      duration: "4 days",
      client: "Bella Vista Restaurant"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % transformations?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, transformations?.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % transformations?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + transformations?.length) % transformations?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTransformation = transformations?.[currentSlide];

  return (
    <section id="transformations" className="pt-16 lg:pt-24 pb-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Transformation Gallery
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Witness the power of professional painting through our portfolio of stunning before and after transformations
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 lg:p-8 shadow-premium">
            {/* Project Info Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">
                  {currentTransformation?.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                    {currentTransformation?.type}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={16} />
                    <span>{currentTransformation?.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="User" size={16} />
                    <span>{currentTransformation?.client}</span>
                  </span>
                </div>
              </div>
              
              {/* Navigation Controls */}
              <div className="flex items-center space-x-2 mt-4 lg:mt-0">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-lg bg-white shadow-soft hover:shadow-premium transition-all duration-300 hover:bg-primary hover:text-white"
                >
                  <Icon name="ChevronLeft" size={20} />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-lg bg-white shadow-soft hover:shadow-premium transition-all duration-300 hover:bg-primary hover:text-white"
                >
                  <Icon name="ChevronRight" size={20} />
                </button>
              </div>
            </div>

            {/* Before/After Images */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* Before Image */}
              <div className="relative group">
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Before
                </div>
                <div className="aspect-video rounded-xl overflow-hidden shadow-soft">
                  <Image
                    src={currentTransformation?.beforeImage}
                    alt={`Before - ${currentTransformation?.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* After Image */}
              <div className="relative group">
                <div className="absolute top-4 left-4 z-10 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  After
                </div>
                <div className="aspect-video rounded-xl overflow-hidden shadow-soft">
                  <Image
                    src={currentTransformation?.afterImage}
                    alt={`After - ${currentTransformation?.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-text-secondary text-center lg:text-left mb-6">
              {currentTransformation?.description}
            </p>

            {/* Slide Indicators */}
            <div className="flex justify-center space-x-2">
              {transformations?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-primary scale-125' :'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-8">
            <Button
              variant="outline"
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
              className="shadow-soft hover:shadow-premium transition-all duration-300"
              onClick={() => window.location.href = '/services-overview'}
            >
              View All Transformations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationCarousel;