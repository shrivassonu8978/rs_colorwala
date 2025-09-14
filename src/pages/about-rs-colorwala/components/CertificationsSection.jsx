import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CertificationsSection = () => {
  const certifications = [
    {
      id: 1,
      title: "Licensed Painting Contractor",
      issuer: "State Licensing Board",
      description: "Fully licensed and bonded painting contractor with all required state certifications for residential and commercial work.",
      benefits: ["Legal compliance", "Professional standards", "Consumer protection"],
      icon: "Award",
      color: "primary"
    },
    {
      id: 2,
      title: "Comprehensive Insurance Coverage",
      issuer: "Professional Insurance Group",
      description: "Complete liability and workers\' compensation insurance protecting both our team and your property during all projects.",
      benefits: ["Property protection", "Liability coverage", "Worker safety"],
      icon: "Shield",
      color: "accent"
    },
    {
      id: 3,
      title: "EPA Lead-Safe Certified",
      issuer: "Environmental Protection Agency",
      description: "Certified for safe work practices when dealing with lead-based paints in homes built before 1978.",
      benefits: ["Health safety", "Environmental compliance", "Proper disposal"],
      icon: "Leaf",
      color: "success"
    },
    {
      id: 4,
      title: "OSHA Safety Trained",
      issuer: "Occupational Safety & Health Administration",
      description: "Our team is trained in workplace safety standards and best practices for construction and painting work.",
      benefits: ["Worker safety", "Accident prevention", "Professional standards"],
      icon: "HardHat",
      color: "warning"
    },
    {
      id: 5,
      title: "Better Business Bureau A+ Rating",
      issuer: "Better Business Bureau",
      description: "Maintained highest rating through consistent quality service, ethical business practices, and customer satisfaction.",
      benefits: ["Trust verification", "Dispute resolution", "Quality assurance"],
      icon: "Star",
      color: "brand-orange"
    },
    {
      id: 6,
      title: "Chamber of Commerce Member",
      issuer: "Local Chamber of Commerce",
      description: "Active member supporting local business community and maintaining high standards of professional service.",
      benefits: ["Community involvement", "Business networking", "Local support"],
      icon: "Building",
      color: "primary"
    }
  ];

  const professionalAffiliations = [
    {
      name: "Painting Contractors Association",
      role: "Active Member",
      description: "Professional development and industry best practices"
    },
    {
      name: "National Association of Home Builders",
      role: "Associate Member",
      description: "Construction industry standards and networking"
    },
    {
      name: "Local Business Alliance",
      role: "Board Member",
      description: "Community business development and support"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      'primary': 'bg-primary text-white',
      'accent': 'bg-accent text-white',
      'success': 'bg-success text-white',
      'warning': 'bg-warning text-white',
      'brand-orange': 'bg-brand-orange text-white'
    };
    return colorMap?.[color] || 'bg-primary text-white';
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Certifications & Professional Standards
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Our certifications and professional affiliations demonstrate our commitment to excellence, safety, and ethical business practices.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {certifications?.map((cert) => (
            <div key={cert?.id} className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 hover:shadow-premium transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(cert?.color)}`}>
                  <Icon name={cert?.icon} size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-text-primary text-sm">{cert?.title}</h3>
                  <p className="text-xs text-text-secondary">{cert?.issuer}</p>
                </div>
              </div>
              
              <p className="text-sm text-text-secondary mb-4 leading-relaxed">{cert?.description}</p>
              
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-text-primary">What this means for you:</h4>
                {cert?.benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                    <span className="text-xs text-text-secondary">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Professional Affiliations */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-6">Professional Affiliations</h3>
            <div className="space-y-6">
              {professionalAffiliations?.map((affiliation, index) => (
                <div key={index} className="bg-muted rounded-xl p-6 hover:bg-white hover:shadow-soft transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Users" size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-1">{affiliation?.name}</h4>
                      <p className="text-sm text-primary font-medium mb-2">{affiliation?.role}</p>
                      <p className="text-sm text-text-secondary">{affiliation?.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop"
                alt="Professional certifications and awards"
                className="w-full h-64 object-cover"
              />
            </div>
            
            <div className="bg-gradient-to-r from-primary to-brand-orange rounded-xl p-6 text-white">
              <h4 className="font-bold mb-2 flex items-center">
                <Icon name="CheckCircle" size={20} className="mr-2" />
                Fully Verified & Trusted
              </h4>
              <p className="text-sm opacity-90">
                All our certifications are current and verified. We maintain the highest standards of professionalism and safety in every project we undertake.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-8">Why Our Certifications Matter</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={24} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Your Protection</h4>
              <p className="text-sm text-text-secondary">
                Our insurance and licensing protect you from liability and ensure professional accountability for all work performed.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Award" size={24} className="text-accent" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Quality Assurance</h4>
              <p className="text-sm text-text-secondary">
                Professional certifications ensure we follow industry best practices and maintain the highest quality standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" size={24} className="text-brand-orange" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Peace of Mind</h4>
              <p className="text-sm text-text-secondary">
                Working with certified professionals means you can trust that your project will be completed safely and correctly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;