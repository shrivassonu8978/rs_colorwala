import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ServiceHero from './components/ServiceHero';
import ServiceFilter from './components/ServiceFilter';
import ServiceCard from './components/ServiceCard';
import ProcessSection from './components/ProcessSection';
import QualityGuarantee from './components/QualityGuarantee';
import Icon from '../../components/AppIcon';


const ServicesOverview = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const services = [
    {
      id: 1,
      category: "Interior Painting",
      title: "Interior Painting & Color Consultation",
      description: "Transform your living spaces with our comprehensive interior painting services. We combine expert color consultation with meticulous preparation and premium paint application to create environments that reflect your personality and enhance your daily life.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      imageAlt: "Beautiful interior room with professional paint finish",
      icon: "Home",
      badge: "Most Popular",
      pricing: "$2,500",
      timeline: "3-5 Days",
      stat: { value: "300+", label: "Rooms Painted" },
      features: [
        "Professional color consultation and custom mixing",
        "Comprehensive surface preparation and priming",
        "Premium paint brands (Sherwin-Williams, Benjamin Moore)",
        "Furniture protection and complete cleanup",
        "5-year warranty on workmanship"
      ],
      filters: ['all', 'residential', 'interior']
    },
    {
      id: 2,
      category: "Exterior Painting",
      title: "Exterior Painting & Weather Protection",
      description: "Enhance your home\'s curb appeal and protect your investment with our professional exterior painting services. We use weather-resistant coatings and proven techniques to ensure lasting beauty and protection against the elements.",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      imageAlt: "Beautiful home exterior with fresh professional paint",
      icon: "TreePine",
      badge: "Weather Resistant",
      pricing: "$4,500",
      timeline: "5-7 Days",
      stat: { value: "150+", label: "Homes Painted" },
      features: [
        "Power washing and comprehensive surface preparation",
        "Weather-resistant premium exterior coatings",
        "Trim, siding, and architectural detail painting",
        "Deck and fence staining services",
        "10-year warranty on exterior finishes"
      ],
      filters: ['all', 'residential', 'exterior']
    },
    {
      id: 3,
      category: "Commercial Services",
      title: "Commercial Painting & Maintenance",
      description: "Professional commercial painting services designed to minimize business disruption while maximizing visual impact. We work around your schedule to deliver exceptional results that enhance your professional environment.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      imageAlt: "Modern commercial office space with professional paint finish",
      icon: "Building",
      badge: "Business Focused",
      pricing: "$8,000",
      timeline: "1-2 Weeks",
      stat: { value: "50+", label: "Businesses Served" },
      features: [
        "Flexible scheduling around business operations",
        "Low-VOC paints for healthy work environments",
        "Specialized coatings for high-traffic areas",
        "Ongoing maintenance programs available",
        "Comprehensive insurance and bonding"
      ],
      filters: ['all', 'commercial', 'interior', 'exterior']
    },
    {
      id: 4,
      category: "Color Consultation",
      title: "Professional Color Consultation",
      description: "Take the guesswork out of color selection with our expert consultation services. Our color specialists analyze your space, lighting, and lifestyle to create the perfect palette that enhances your environment.",
      image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      imageAlt: "Color consultant showing paint samples to homeowner",
      icon: "Palette",
      badge: "Expert Guidance",
      pricing: "$150",
      timeline: "2 Hours",
      stat: { value: "500+", label: "Consultations" },
      features: [
        "Comprehensive color psychology analysis",
        "Lighting assessment and recommendations",
        "Custom color palette creation",
        "Paint sample coordination and testing",
        "Detailed color specification documentation"
      ],
      filters: ['all', 'residential', 'specialty']
    }
  ];

  const filteredServices = services?.filter(service => 
    activeFilter === 'all' || service?.filters?.includes(activeFilter)
  );

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <>
      <Helmet>
        <title>Professional Painting Services | RS Colorwala Pro</title>
        <meta name="description" content="Comprehensive painting services including interior, exterior, commercial painting and color consultation. Expert craftsmanship with 5-year warranty. Get your free quote today." />
        <meta name="keywords" content="painting services, interior painting, exterior painting, commercial painting, color consultation, professional painters" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <ServiceHero />
        
        {/* Service Filter */}
        <ServiceFilter 
          onFilterChange={handleFilterChange}
          activeFilter={activeFilter}
        />
        
        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="space-y-20">
              {filteredServices?.map((service, index) => (
                <ServiceCard
                  key={service?.id}
                  service={service}
                  isReversed={index % 2 !== 0}
                />
              ))}
            </div>
            
            {filteredServices?.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Search" size={24} className="text-text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  No services found
                </h3>
                <p className="text-text-secondary">
                  Try adjusting your filter or search terms to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </section>
        
        {/* Process Section */}
        <ProcessSection />
        
        {/* Quality Guarantee */}
        <QualityGuarantee />
        
        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-brand-orange text-white">
          <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Get a free consultation and detailed quote for your painting project. Our experts are ready to bring your vision to life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2">
                <Icon name="Calendar" size={20} />
                <span>Schedule Free Consultation</span>
              </button>
              
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center space-x-2">
                <Icon name="Phone" size={20} />
                <span>Call (555) 123-4567</span>
              </button>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} />
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span>5-Year Warranty</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span>On-Time Guarantee</span>
              </div>
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default ServicesOverview;