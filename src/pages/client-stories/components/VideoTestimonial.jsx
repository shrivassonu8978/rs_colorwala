import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoTestimonial = ({ testimonial }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  return (
    <div className="bg-card rounded-xl shadow-soft overflow-hidden">
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-muted">
        {!isPlaying ? (
          <>
            <Image
              src={testimonial?.thumbnail}
              alt={`${testimonial?.clientName} testimonial`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Play"
                onClick={handlePlayVideo}
                className="rounded-full w-16 h-16 shadow-premium hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {testimonial?.duration}
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center">
              <Icon name="Play" size={48} className="text-text-secondary mb-4 mx-auto" />
              <p className="text-text-secondary">Video would play here</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPlaying(false)}
                className="mt-2"
              >
                Back to Thumbnail
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Testimonial Content */}
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <Image
            src={testimonial?.clientAvatar}
            alt={testimonial?.clientName}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-text-primary mb-1">{testimonial?.clientName}</h4>
            <p className="text-sm text-text-secondary mb-2">{testimonial?.projectType} • {testimonial?.location}</p>
            <div className="flex items-center space-x-1 mb-3">
              {[...Array(5)]?.map((_, i) => (
                <Icon key={i} name="Star" size={14} className="text-warning fill-current" />
              ))}
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              "{testimonial?.quote}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTestimonial;