import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactMethods = () => {
  const contactMethods = [
    {
      icon: "Phone",
      title: "Call for Immediate Consultation",
      description: "Speak directly with our painting experts for quick questions and project discussions.",
      contact: "(555) PAINT-RS",
      subtext: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
      action: "tel:+1-555-PAINT-RS",
      color: "primary",
      featured: true
    },
    {
      icon: "Mail",
      title: "Email for Detailed Inquiries",
      description: "Send us detailed project information, photos, and specific requirements.",
      contact: "hello@rscolorwala.com",
      subtext: "Response within 4 hours",
      action: "mailto:hello@rscolorwala.com",
      color: "accent"
    },
    {
      icon: "MessageSquare",
      title: "Text for Quick Updates",
      description: "Get quick answers about scheduling, pricing, or project status updates.",
      contact: "(555) 724-6877",
      subtext: "Text-friendly number",
      action: "sms:+15557246877",
      color: "brand-orange"
    },
    {
      icon: "Calendar",
      title: "Schedule Online Consultation",
      description: "Book a free color consultation and project assessment at your convenience.",
      contact: "Book Appointment",
      subtext: "Free 30-minute consultation",
      action: "/color-consultation",
      color: "success"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Choose Your Preferred Way to Connect
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We offer multiple ways to reach us because we know everyone has different communication preferences. No matter how you contact us, you'll receive the same expert service and attention.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {contactMethods?.map((method, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-premium transition-all duration-300 border border-border group ${
                method?.featured ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              {/* Featured Badge */}
              {method?.featured && (
                <div className="absolute -top-3 left-6">
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 bg-${method?.color}/10 group-hover:bg-${method?.color}/20 transition-colors duration-300`}>
                <Icon 
                  name={method?.icon} 
                  size={24} 
                  className={`text-${method?.color} group-hover:scale-110 transition-transform duration-300`}
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                {method?.title}
              </h3>
              
              <p className="text-text-secondary mb-4 leading-relaxed">
                {method?.description}
              </p>

              {/* Contact Info */}
              <div className="space-y-2 mb-6">
                <div className={`text-lg font-semibold text-${method?.color}`}>
                  {method?.contact}
                </div>
                <div className="text-sm text-text-secondary">
                  {method?.subtext}
                </div>
              </div>

              {/* Action Button */}
              <a
                href={method?.action}
                className={`inline-flex items-center space-x-2 bg-${method?.color} text-white px-4 py-2 rounded-lg font-medium hover:bg-${method?.color}/90 transition-all duration-300 shadow-soft hover:shadow-premium`}
              >
                <Icon name={method?.icon} size={16} />
                <span>
                  {method?.icon === 'Phone' ? 'Call Now' : 
                   method?.icon === 'Mail' ? 'Send Email' :
                   method?.icon === 'MessageSquare' ? 'Send Text' : 'Book Now'}
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 text-center">
          <div className="bg-warning/10 border border-warning/20 rounded-xl p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="AlertTriangle" size={20} className="text-warning" />
              <h3 className="text-lg font-semibold text-text-primary">Emergency Paint Services</h3>
            </div>
            <p className="text-text-secondary mb-3">
              Water damage, urgent commercial needs, or last-minute event preparation?
            </p>
            <a 
              href="tel:+1-555-724-6877"
              className="inline-flex items-center space-x-2 bg-warning text-white px-4 py-2 rounded-lg font-medium hover:bg-warning/90 transition-all duration-300"
            >
              <Icon name="Phone" size={16} />
              <span>Emergency Line: (555) 724-6877</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;