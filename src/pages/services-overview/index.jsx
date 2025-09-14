import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ServiceHero from './components/ServiceHero';
import ServiceCard from './components/ServiceCard';
import Icon from '../../components/AppIcon';


const ServicesOverview = () => {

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
    },
    {
      id: 2,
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
    },
    {
      id: 3,
      category: "Wood Painting",
      title: "Wood Painting - Glossy & Matte Finishes",
      description: "Specialized wood painting services with both glossy and matte finish options. Perfect for furniture, cabinets, doors, and trim work. We use premium wood-specific paints and stains to enhance the natural beauty of wood while providing lasting protection.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      imageAlt: "Beautiful wood furniture with professional paint finish",
      icon: "TreePine",
      badge: "Wood Specialist",
      pricing: "$1,200",
      timeline: "2-4 Days",
      stat: { value: "200+", label: "Wood Projects" },
      features: [
        "Glossy finish for high-shine, easy-to-clean surfaces",
        "Matte finish for sophisticated, non-reflective look",
        "Wood-specific primers and sealers",
        "Cabinet refinishing and restoration",
        "Furniture painting and restoration",
        "Door and trim painting services"
      ],
    }
  ];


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
        
        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="space-y-20">
              {services?.map((service, index) => (
                <ServiceCard
                  key={service?.id}
                  service={service}
                  isReversed={index % 2 !== 0}
                />
              ))}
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