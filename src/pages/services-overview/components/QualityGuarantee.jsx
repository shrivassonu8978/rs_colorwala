import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const QualityGuarantee = () => {
  const guarantees = [
    {
      icon: "Shield",
      title: "5-Year Warranty",
      description: "Comprehensive warranty on all workmanship and materials, giving you complete peace of mind.",
      color: "success"
    },
    {
      icon: "Award",
      title: "Premium Materials",
      description: "We exclusively use top-tier paints from Sherwin-Williams, Benjamin Moore, and other trusted brands.",
      color: "primary"
    },
    {
      icon: "Users",
      title: "Licensed & Insured",
      description: "Fully licensed contractors with comprehensive insurance coverage for your protection.",
      color: "trust"
    },
    {
      icon: "Clock",
      title: "On-Time Guarantee",
      description: "We commit to project timelines and provide daily updates on progress and any adjustments needed.",
      color: "brand-orange"
    }
  ];

  const certifications = [
    {
      name: "Better Business Bureau",
      rating: "A+",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "EPA Lead-Safe Certified",
      rating: "Certified",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Local Chamber of Commerce",
      rating: "Member",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Sherwin-Williams ProClassic",
      rating: "Partner",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Shield" size={16} />
            <span>Quality Guarantee</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-text-primary mb-6">
            Your Investment is
            <span className="block text-transparent bg-gradient-to-r from-success to-primary bg-clip-text">
              Protected
            </span>
          </h2>
          
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We stand behind every project with comprehensive warranties, premium materials, and professional certifications. Your satisfaction is our guarantee.
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {guarantees?.map((guarantee, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 border border-border text-center group">
              <div className={`w-16 h-16 bg-${guarantee?.color}/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={guarantee?.icon} size={28} className={`text-${guarantee?.color}`} />
              </div>
              
              <h3 className="text-xl font-bold text-text-primary mb-3">
                {guarantee?.title}
              </h3>
              
              <p className="text-text-secondary leading-relaxed">
                {guarantee?.description}
              </p>
            </div>
          ))}
        </div>

        {/* No Surprises Promise */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-premium border border-border mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                <Icon name="CheckCircle" size={14} />
                <span>No Surprises Promise</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-text-primary mb-4">
                Transparent Process, Predictable Results
              </h3>
              
              <p className="text-text-secondary mb-6 leading-relaxed">
                Our detailed preparation process ensures no hidden costs or unexpected delays. From initial assessment to final cleanup, you'll know exactly what to expect at every step.
              </p>
              
              <div className="space-y-3">
                {[
                  "Detailed written estimates with material breakdowns",
                  "Daily progress updates and photo documentation",
                  "Comprehensive cleanup included in every project",
                  "Post-project maintenance guidance and support"
                ]?.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Icon name="Check" size={12} className="text-success" />
                    </div>
                    <span className="text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Professional painter showing detailed work process"
                className="w-full h-[300px] object-cover rounded-xl"
              />
              
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-premium p-4 border border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">100%</div>
                  <div className="text-xs text-text-secondary">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-text-primary mb-8">
            Trusted & Certified Professionals
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-soft border border-border hover:shadow-premium transition-all duration-300">
                <div className="w-16 h-16 bg-muted rounded-lg mx-auto mb-3 flex items-center justify-center overflow-hidden">
                  <Image
                    src={cert?.logo}
                    alt={`${cert?.name} certification logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-sm font-medium text-text-primary mb-1">{cert?.name}</div>
                <div className="text-xs text-success font-medium">{cert?.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityGuarantee;