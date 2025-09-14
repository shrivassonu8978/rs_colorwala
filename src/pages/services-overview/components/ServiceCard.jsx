import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, isReversed = false }) => {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:grid-flow-col-dense' : ''}`}>
      {/* Image */}
      <div className={`relative ${isReversed ? 'lg:col-start-2' : ''}`}>
        <div className="relative rounded-2xl overflow-hidden shadow-premium group">
          <Image
            src={service?.image}
            alt={service?.imageAlt}
            className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Service Badge */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center space-x-2">
            <Icon name={service?.icon} size={16} className="text-primary" />
            <span className="text-sm font-medium text-text-primary">{service?.badge}</span>
          </div>
        </div>
        
        {/* Floating Stats */}
        <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-premium p-4 border border-border">
          <div className="text-center">
            <div className="text-xl font-bold text-primary">{service?.stat?.value}</div>
            <div className="text-xs text-text-secondary">{service?.stat?.label}</div>
          </div>
        </div>
      </div>
      {/* Content */}
      <div className={`${isReversed ? 'lg:col-start-1' : ''}`}>
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
          <Icon name={service?.icon} size={14} />
          <span>{service?.category}</span>
        </div>
        
        <h3 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
          {service?.title}
        </h3>
        
        <p className="text-lg text-text-secondary mb-6 leading-relaxed">
          {service?.description}
        </p>
        
        {/* Features */}
        <div className="space-y-3 mb-8">
          {service?.features?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                <Icon name="Check" size={12} className="text-success" />
              </div>
              <span className="text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>
        
        {/* Pricing & Timeline */}
        <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-muted rounded-xl">
          <div>
            <div className="text-sm text-text-secondary mb-1">Starting From</div>
            <div className="text-xl font-bold text-primary">{service?.pricing}</div>
          </div>
          <div>
            <div className="text-sm text-text-secondary mb-1">Timeline</div>
            <div className="text-xl font-bold text-text-primary">{service?.timeline}</div>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            iconName="MessageSquare"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Get Quote
          </Button>
          
          <Button
            variant="outline"
            iconName="Eye"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            View Portfolio
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;