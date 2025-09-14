import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ClientTestimonials = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      location: "Westfield, NJ",
      project: "Living Room & Kitchen Interior",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1494790108755-2616c6d4e6e2?w=400&h=400&fit=crop",
      quote: "RS Colorwala transformed our home beyond our wildest dreams. Their color expertise helped us create a space that truly reflects our personality. The attention to detail was incredible!",
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&h=200&fit=crop",
      duration: "4 days",
      year: "2024"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      location: "Summit, NJ",
      project: "Complete Exterior Painting",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      quote: "Professional, punctual, and perfectionist. The team worked around our schedule and delivered exceptional results. Our home's curb appeal has increased dramatically!",
      beforeImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop",
      duration: "6 days",
      year: "2024"
    },
    {
      id: 3,
      name: "Jennifer Chen",
      location: "Morristown, NJ",
      project: "Office Space Renovation",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      quote: "The color consultation was invaluable. They helped us choose colors that boost productivity and create a welcoming environment for our clients. Highly recommend!",
      beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=300&h=200&fit=crop",
      duration: "3 days",
      year: "2024"
    }
  ];

  const stats = [
    { number: "2,500+", label: "Happy Clients", icon: "Users" },
    { number: "15+", label: "Years Experience", icon: "Calendar" },
    { number: "4.9/5", label: "Average Rating", icon: "Star" },
    { number: "100%", label: "Satisfaction Rate", icon: "ThumbsUp" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Real stories from real clients who experienced the RS Colorwala transformation
          </p>
        </div>  

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {testimonials?.map((testimonial) => (
            <div
              key={testimonial?.id}
              className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 group"
            >
              {/* Client Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden shadow-soft">
                    <Image
                      src={testimonial?.videoThumbnail}
                      alt={testimonial?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Video Play Button */}
                  <button
                    onClick={() => setSelectedVideo(testimonial)}
                    className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Icon name="Play" size={20} color="white" />
                  </button>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-text-primary">{testimonial?.name}</h4>
                  <p className="text-sm text-text-secondary">{testimonial?.location}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {[...Array(testimonial?.rating)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={14} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                    {testimonial?.project}
                  </span>
                  <span>{testimonial?.year}</span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-text-secondary">
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{testimonial?.duration}</span>
                  </span>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-text-secondary italic mb-6 leading-relaxed">
                "{testimonial?.quote}"
              </blockquote>

              {/* Before/After Preview */}
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={testimonial?.beforeImage}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-1 left-1 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    Before
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={testimonial?.afterImage}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-1 left-1 bg-emerald-500 text-white text-xs px-2 py-1 rounded">
                    After
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Video Modal Placeholder */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-text-primary">
                  {selectedVideo?.name}'s Story
                </h4>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors duration-300"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Icon name="Play" size={48} className="text-slate-400 mb-2" />
                  <p className="text-slate-500">Video testimonial would play here</p>
                </div>
              </div>
              <p className="text-text-secondary italic">
                "{selectedVideo?.quote}"
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClientTestimonials;