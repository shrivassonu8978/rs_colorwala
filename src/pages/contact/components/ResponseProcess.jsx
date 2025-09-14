import React from 'react';
import Icon from '../../../components/AppIcon';

const ResponseProcess = () => {
  const responseSteps = [
    {
      step: 1,
      icon: 'MessageCircle',
      title: 'Initial Response',
      timeframe: 'Within 2 hours',
      description: 'We acknowledge your inquiry and schedule a convenient time to discuss your project in detail.',
      details: [
        'Confirmation of your contact information',
        'Initial project scope discussion',
        'Scheduling of consultation appointment'
      ]
    },
    {
      step: 2,
      icon: 'Calendar',
      title: 'Free Consultation',
      timeframe: 'Within 24-48 hours',
      description: 'Our expert visits your space to assess the project and provide professional recommendations.',
      details: [
        'On-site project evaluation',
        'Color consultation and recommendations',
        'Surface condition assessment',
        'Timeline and logistics discussion'
      ]
    },
    {
      step: 3,
      icon: 'FileText',
      title: 'Detailed Proposal',
      timeframe: 'Within 24 hours of consultation',
      description: 'You receive a comprehensive proposal with transparent pricing and project timeline.',
      details: [
        'Itemized cost breakdown',
        'Material specifications',
        'Project timeline with milestones',
        'Warranty and guarantee information'
      ]
    },
    {
      step: 4,
      icon: 'Handshake',
      title: 'Project Approval',
      timeframe: 'At your convenience',
      description: 'Once approved, we schedule your project and begin the transformation process.',
      details: [
        'Contract signing and project scheduling',
        'Material ordering and preparation',
        'Pre-project communication and coordination',
        'Project kickoff and execution'
      ]
    }
  ];

  const commitments = [
    {
      icon: 'Shield',
      title: 'No Pressure Approach',
      description: 'We believe in educating our clients and letting the quality of our work speak for itself. No high-pressure sales tactics, ever.'
    },
    {
      icon: 'Clock',
      title: 'Respect Your Time',
      description: 'We arrive on time for consultations and respond promptly to all communications. Your time is valuable, and we treat it that way.'
    },
    {
      icon: 'Heart',
      title: 'Honest Communication',
      description: 'We provide transparent pricing, realistic timelines, and honest assessments. If we\'re not the right fit, we\'ll tell you.'
    },
    {
      icon: 'Award',
      title: 'Quality Guarantee',
      description: 'Every consultation comes with professional recommendations backed by our years of experience and commitment to excellence.'
    }
  ];

  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            How We Respond to Your Inquiry
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We've designed our response process to be thorough yet efficient, ensuring you get the information 
            you need to make confident decisions about your painting project.
          </p>
        </div>

        {/* Response Timeline */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {responseSteps?.map((step, index) => (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < responseSteps?.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 transform translate-x-0 z-0"></div>
                )}
                
                {/* Step Card */}
                <div className="relative bg-background rounded-xl p-6 shadow-soft border border-border hover:shadow-premium transition-all duration-300 group z-10">
                  {/* Step Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold shadow-soft">
                    {step?.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon name={step?.icon} size={24} className="text-primary" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {step?.title}
                  </h3>
                  
                  <div className="text-sm font-medium text-accent mb-3">
                    {step?.timeframe}
                  </div>
                  
                  <p className="text-text-secondary mb-4 text-sm leading-relaxed">
                    {step?.description}
                  </p>
                  
                  {/* Details */}
                  <ul className="space-y-1">
                    {step?.details?.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2 text-xs text-text-secondary">
                        <Icon name="Check" size={12} className="text-success mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Commitments */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              Our Commitments to You
            </h3>
            <p className="text-text-secondary max-w-2xl mx-auto">
              These principles guide every interaction we have with potential and current clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commitments?.map((commitment, index) => (
              <div key={index} className="bg-background rounded-xl p-6 shadow-soft border border-border hover:shadow-premium transition-all duration-300 group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon name={commitment?.icon} size={24} className="text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                      {commitment?.title}
                    </h4>
                    <p className="text-text-secondary leading-relaxed">
                      {commitment?.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Don't wait to transform your space. The sooner you reach out, the sooner we can begin 
              creating the beautiful, professionally painted environment you've been dreaming of.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="tel:+1-555-PAINT-RS"
                className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Phone" size={20} />
                <span>Call Now: (555) PAINT-RS</span>
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center space-x-2 bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="MessageSquare" size={20} />
                <span>Send Message</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponseProcess;