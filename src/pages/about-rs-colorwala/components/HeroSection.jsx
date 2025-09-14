import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-orange rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-brand-orange rounded-lg flex items-center justify-center shadow-lg">
                  <Icon name="Palette" size={24} color="white" strokeWidth={2.5} />
                </div>
                <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Est. 2018
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                Crafting Color Stories
                <span className="block text-primary">Since 2018</span>
              </h1>
              
              <p className="text-lg text-text-secondary leading-relaxed">
                From humble beginnings as traditional painters to becoming the region's premier color transformation specialists, RS Colorwala has been adding colors and adding life to homes and businesses across the community.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-text-secondary">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">6</div>
                <div className="text-sm text-text-secondary">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-sm text-text-secondary">Client Satisfaction</div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-border shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Heart" size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">Our Mission</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    "Adding Colors, Adding Life" isn't just our tagline—it's our promise to transform spaces into environments that inspire, energize, and elevate daily experiences through the power of color and craftsmanship.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=700&fit=crop"
                alt="RS Colorwala team working on a residential painting project"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-premium border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-emerald-600 rounded-lg flex items-center justify-center">
                  <Icon name="Award" size={20} color="white" />
                </div>
                <div>
                  <div className="font-semibold text-text-primary">Certified Professionals</div>
                  <div className="text-sm text-text-secondary">Licensed & Insured</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;