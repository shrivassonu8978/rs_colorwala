import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedStory = ({ story }) => {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl overflow-hidden mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Story Content */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-warning text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
              <Icon name="Star" size={14} />
              <span>Featured Story</span>
            </div>
            <span className="text-sm text-text-secondary">•</span>
            <span className="text-sm text-text-secondary">{story?.category}</span>
          </div>

          <h2 className="text-3xl font-bold text-text-primary mb-4 leading-tight">
            {story?.title}
          </h2>

          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            {story?.description}
          </p>

          {/* Client Info */}
          <div className="flex items-center space-x-4 mb-6">
            <Image
              src={story?.clientAvatar}
              alt={story?.clientName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-text-primary">{story?.clientName}</h4>
              <p className="text-sm text-text-secondary">{story?.clientTitle} • {story?.location}</p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex items-center space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
              ))}
            </div>
            <span className="text-sm font-medium text-text-primary">5.0</span>
            <span className="text-sm text-text-secondary">• Verified Review</span>
          </div>

          {/* Quote */}
          <blockquote className="text-text-primary text-lg italic leading-relaxed mb-6 pl-4 border-l-4 border-primary">
            "{story?.testimonial}"
          </blockquote>

          {/* Project Details */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <Icon name="Calendar" size={20} className="text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-text-primary">{story?.duration}</p>
              <p className="text-xs text-text-secondary">Duration</p>
            </div>
            <div className="text-center">
              <Icon name="Home" size={20} className="text-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-text-primary">{story?.rooms} Rooms</p>
              <p className="text-xs text-text-secondary">Painted</p>
            </div>
            <div className="text-center">
              <Icon name="DollarSign" size={20} className="text-warning mx-auto mb-2" />
              <p className="text-sm font-medium text-text-primary">{story?.investment}</p>
              <p className="text-xs text-text-secondary">Investment</p>
            </div>
          </div>

          <Button
            variant="default"
            size="lg"
            iconName="ArrowRight"
            iconPosition="right"
            className="w-full sm:w-auto"
          >
            Read Full Story
          </Button>
        </div>

        {/* Story Images */}
        <div className="relative">
          <div className="grid grid-cols-2 h-full">
            <div className="relative overflow-hidden">
              <Image
                src={story?.beforeImage}
                alt="Before transformation"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium">
                Before
              </div>
            </div>
            <div className="relative overflow-hidden">
              <Image
                src={story?.afterImage}
                alt="After transformation"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                After
              </div>
            </div>
          </div>
          
          {/* Overlay with play button for video */}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="default"
              size="lg"
              iconName="Play"
              className="rounded-full w-16 h-16 shadow-premium"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedStory;