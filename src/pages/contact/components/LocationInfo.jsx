import React from 'react';
import Icon from '../../../components/AppIcon';

const LocationInfo = () => {
  const businessHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM', available: true },
    { day: 'Saturday', hours: '9:00 AM - 4:00 PM', available: true },
    { day: 'Sunday', hours: 'Closed', available: false, note: 'Emergency services available' }
  ];

  const locationFeatures = [
    {
      icon: 'MapPin',
      title: 'Showroom Location',
      description: '1247 Painter\'s Way, Colorville, CA 90210',
      action: 'Get Directions',
      link: 'https://maps.google.com/?q=1247+Painters+Way+Colorville+CA+90210'
    },
    {
      icon: 'Car',
      title: 'Free Parking',
      description: 'Ample parking available in front of our showroom',
      action: 'View Parking',
      link: '#parking'
    },
    {
      icon: 'Palette',
      title: 'Color Sample Library',
      description: 'Browse thousands of paint colors and finishes in person',
      action: 'Schedule Visit',
      link: '/color-consultation'
    },
    {
      icon: 'Users',
      title: 'Meet Our Team',
      description: 'Consult with our color experts and project managers',
      action: 'Book Consultation',
      link: '/color-consultation'
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Location Details */}
          <div className="space-y-8">
            {/* Section Header */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                Visit Our Showroom
              </h2>
              <p className="text-lg text-text-secondary">
                See our work up close, browse color samples, and meet the team that will transform your space. 
                Our showroom is designed to inspire and help you visualize your project.
              </p>
            </div>

            {/* Business Hours */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Clock" size={20} className="text-primary" />
                <span>Business Hours</span>
              </h3>
              
              <div className="space-y-3">
                {businessHours?.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${schedule?.available ? 'bg-success' : 'bg-muted'}`}></div>
                      <span className="font-medium text-text-primary">{schedule?.day}</span>
                    </div>
                    <div className="text-right">
                      <div className={`font-medium ${schedule?.available ? 'text-text-primary' : 'text-text-secondary'}`}>
                        {schedule?.hours}
                      </div>
                      {schedule?.note && (
                        <div className="text-xs text-text-secondary">{schedule?.note}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                <div className="flex items-center space-x-2 text-accent">
                  <Icon name="Phone" size={16} />
                  <span className="text-sm font-medium">Emergency services available 24/7</span>
                </div>
              </div>
            </div>

            {/* Location Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {locationFeatures?.map((feature, index) => (
                <div key={index} className="bg-card rounded-lg p-4 shadow-soft border border-border hover:shadow-premium transition-all duration-300 group">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon name={feature?.icon} size={20} className="text-primary" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-text-primary mb-1">{feature?.title}</h4>
                      <p className="text-sm text-text-secondary mb-2">{feature?.description}</p>
                      <a 
                        href={feature?.link}
                        className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-300"
                      >
                        {feature?.action} →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Service Area */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Map" size={20} className="text-primary" />
                <span>Service Area</span>
              </h3>
              
              <p className="text-text-secondary mb-4">
                We proudly serve the greater Colorville metropolitan area and surrounding communities within a 30-mile radius.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                {[
                  'Colorville', 'Paintington', 'Brushwood', 'Palette Hills', 
                  'Canvas Creek', 'Spectrum Valley', 'Hue Harbor', 'Tint Town',
                  'Shade Springs', 'Pigment Park', 'Dye District', 'Finish Falls'
                ]?.map((area, index) => (
                  <div key={index} className="flex items-center space-x-2 py-1">
                    <Icon name="MapPin" size={12} className="text-accent" />
                    <span className="text-text-secondary">{area}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 text-sm text-text-secondary">
                <strong>Not sure if we serve your area?</strong> Give us a call - we often make exceptions for special projects!
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="space-y-6">
            {/* Map Container */}
            <div className="bg-card rounded-xl overflow-hidden shadow-soft border border-border">
              <div className="h-96 relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="RS Colorwala Showroom Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=34.0522,-118.2437&z=14&output=embed"
                  className="border-0"
                />
                
                {/* Map Overlay */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-10 rounded-lg p-3 shadow-soft">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-text-primary">RS Colorwala Showroom</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://maps.google.com/?q=1247+Painters+Way+Colorville+CA+90210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Navigation" size={18} />
                <span>Get Directions</span>
              </a>
              
              <a
                href="tel:+1-555-PAINT-RS"
                className="flex items-center justify-center space-x-2 bg-accent text-white px-4 py-3 rounded-lg font-medium hover:bg-accent/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Phone" size={18} />
                <span>Call Showroom</span>
              </a>
            </div>

            {/* Nearby Landmarks */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Nearby Landmarks
              </h3>
              
              <div className="space-y-3">
                {[
                  { name: 'Home Depot', distance: '0.3 miles', direction: 'North' },
                  { name: 'Sherwin-Williams Store', distance: '0.5 miles', direction: 'East' },
                  { name: 'Colorville Shopping Center', distance: '0.8 miles', direction: 'South' },
                  { name: 'Paint & Design District', distance: '1.2 miles', direction: 'West' }
                ]?.map((landmark, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                    <div className="flex items-center space-x-2">
                      <Icon name="MapPin" size={14} className="text-text-secondary" />
                      <span className="text-text-primary">{landmark?.name}</span>
                    </div>
                    <div className="text-sm text-text-secondary">
                      {landmark?.distance} {landmark?.direction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationInfo;