import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessSection = () => {
  const processSteps = [
    {
      id: 1,
      icon: "MessageSquare",
      title: "Initial Consultation",
      description: "We discuss your vision, assess the space, and provide expert recommendations tailored to your needs and budget.",
      duration: "30-60 minutes",
      color: "primary"
    },
    {
      id: 2,
      icon: "Calculator",
      title: "Detailed Estimate",
      description: "Comprehensive quote including materials, labor, timeline, and detailed breakdown of all costs with no hidden fees.",
      duration: "24-48 hours",
      color: "brand-orange"
    },
    {
      id: 3,
      icon: "Palette",
      title: "Color Selection",
      description: "Professional color consultation with samples, lighting analysis, and custom color matching to achieve your perfect palette.",
      duration: "1-2 hours",
      color: "accent"
    },
    {
      id: 4,
      icon: "Settings",
      title: "Surface Preparation",
      description: "Thorough cleaning, sanding, priming, and repair work to ensure optimal paint adhesion and long-lasting results.",
      duration: "1-2 days",
      color: "trust"
    },
    {
      id: 5,
      icon: "Brush",
      title: "Professional Application",
      description: "Expert painting using premium materials and proven techniques, with daily progress updates and quality checks.",
      duration: "2-5 days",
      color: "success"
    },
    {
      id: 6,
      icon: "CheckCircle",
      title: "Final Inspection",
      description: "Comprehensive walkthrough, touch-ups, cleanup, and warranty documentation to ensure complete satisfaction.",
      duration: "Final day",
      color: "warning"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-muted/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Workflow" size={16} />
            <span>Our Process</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-text-primary mb-6">
            How We Deliver
            <span className="block text-transparent bg-gradient-to-r from-primary to-brand-orange bg-clip-text">
              Perfect Results
            </span>
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our proven 6-step process ensures every project is completed to the highest standards, on time, and within budget. No surprises, just exceptional results.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-brand-orange to-success transform -translate-y-1/2 z-0"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {processSteps?.map((step, index) => (
              <div key={step?.id} className="relative">
                {/* Mobile Connection Line */}
                {index < processSteps?.length - 1 && (
                  <div className="lg:hidden absolute top-20 left-1/2 w-0.5 h-16 bg-gradient-to-b from-primary to-brand-orange transform -translate-x-1/2 z-0"></div>
                )}
                
                <div className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 border border-border relative">
                  {/* Step Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-primary to-brand-orange rounded-full flex items-center justify-center text-white text-sm font-bold shadow-premium">
                    {step?.id}
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-${step?.color}/10 rounded-xl flex items-center justify-center mb-4`}>
                    <Icon name={step?.icon} size={24} className={`text-${step?.color}`} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {step?.title}
                  </h3>
                  
                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {step?.description}
                  </p>
                  
                  {/* Duration */}
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="Clock" size={14} className="text-text-secondary" />
                    <span className="text-text-secondary font-medium">{step?.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-premium border border-border max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to Start Your Transformation?
            </h3>
            <p className="text-text-secondary mb-6">
              Get a detailed timeline and quote for your specific project. Our consultation is always free and includes color recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-300 flex items-center justify-center space-x-2">
                <Icon name="Calendar" size={18} />
                <span>Schedule Consultation</span>
              </button>
              <button className="border border-border text-text-primary px-6 py-3 rounded-lg font-medium hover:bg-muted transition-colors duration-300 flex items-center justify-center space-x-2">
                <Icon name="Phone" size={18} />
                <span>Call Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;