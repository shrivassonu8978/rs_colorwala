import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StoryCard = ({ story, onReadMore }) => {
  return (
    <div className="bg-card rounded-xl shadow-soft hover:shadow-premium transition-all duration-300 overflow-hidden group">
      {/* Story Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={story?.image}
          alt={story?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            story?.type === 'residential' ?'bg-primary/10 text-primary' 
              : story?.type === 'commercial' ?'bg-accent/10 text-accent' :'bg-brand-orange/10 text-brand-orange'
          }`}>
            {story?.type === 'residential' ? 'Home' : story?.type === 'commercial' ? 'Business' : 'Property'}
          </span>
        </div>
        {story?.featured && (
          <div className="absolute top-4 right-4">
            <div className="bg-warning text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
              <Icon name="Star" size={12} />
              <span>Featured</span>
            </div>
          </div>
        )}
      </div>
      {/* Story Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors duration-300">
            {story?.title}
          </h3>
          <div className="flex items-center space-x-1 text-warning">
            {[...Array(5)]?.map((_, i) => (
              <Icon key={i} name="Star" size={14} className="fill-current" />
            ))}
          </div>
        </div>

        <p className="text-text-secondary text-sm mb-4 line-clamp-3">
          {story?.excerpt}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Image
              src={story?.clientAvatar}
              alt={story?.clientName}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-text-primary">{story?.clientName}</p>
              <p className="text-xs text-text-secondary">{story?.location}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-text-secondary">Project Value</p>
            <p className="text-sm font-semibold text-accent">{story?.projectValue}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-text-secondary">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={12} />
              <span>{story?.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Home" size={12} />
              <span>{story?.rooms} rooms</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => onReadMore(story)}
            className="text-xs"
          >
            Read Story
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;