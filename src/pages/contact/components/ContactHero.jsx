import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/90 to-brand-orange pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-10 rounded-full px-4 py-2 mb-6">
            <Icon name="MapPin" size={16} color="white" />
            <span className="text-white text-sm font-medium">Local Painting Experts</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Your Trusted 
            <span className="block text-accent font-accent">Painting Experts</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Providing trusted painting services in your local area. From family homes to commercial spaces, we deliver quality results with care and reliability.
          </p>

          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="tel:+918799642213"
              className="flex items-center space-x-3 bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 shadow-premium hover:shadow-color-primary"
            >
              <Icon name="Phone" size={20} />
              <span>+918799642213</span>
            </a>
            
            <a 
              href="mailto:hello@rscolorwala.com"
              className="flex items-center space-x-3 bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300"
            >
              <Icon name="Mail" size={20} />
              <span>shrivassonu8978@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;