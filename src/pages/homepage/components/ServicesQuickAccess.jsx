import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ServicesQuickAccess = () => {
  const services = [
    {
      id: 1,
      title: "Interior Painting",
      description: "Transform your indoor spaces with premium paints and expert color consultation",
      icon: "Home",
      color: "from-blue-500 to-blue-700",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      benefits: ["Color Psychology Expertise", "Premium Materials", "3-Year Warranty"],
      link: "/services-overview"
    },
    {
      id: 2,
      title: "Exterior Painting",
      description: "Weather-resistant finishes that protect and beautify your property's exterior",
      icon: "Building",
      color: "from-emerald-500 to-emerald-700",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      benefits: ["Weather Protection", "Curb Appeal Enhancement", "Property Value Increase"],
      link: "/services-overview"
    },
    {
      id: 3,
      title: "Commercial Projects",
      description: "Professional painting solutions for offices, retail spaces, and commercial properties",
      icon: "Briefcase",
      color: "from-purple-500 to-purple-700",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      benefits: ["Minimal Disruption", "Professional Results", "Flexible Scheduling"],
      link: "/services-overview"
    },
    {
      id: 4,
      title: "Color Consultation",
      description: "Expert guidance to choose the perfect colors that reflect your style and personality",
      icon: "Palette",
      color: "from-orange-500 to-orange-700",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      benefits: ["Personalized Recommendations", "Trend Insights", "Mood Enhancement"],
      link: "/color-consultation"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Our Services
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comprehensive painting solutions tailored to transform your space and exceed your expectations
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services?.map((service) => (
            <Link
              key={service?.id}
              to={service?.link}
              className="group block"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 transform hover:-translate-y-2 h-full">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service?.image}
                    alt={service?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${service?.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300`}>
                      <Icon name={service?.icon} size={24} color="white" strokeWidth={2} />
                    </div>
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="absolute top-4 left-4 w-3 h-3 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                    {service?.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {service?.description}
                  </p>

                  {/* Benefits List */}
                  <div className="space-y-2">
                    {service?.benefits?.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-text-secondary">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <div className="flex items-center space-x-2 text-primary font-medium text-sm group-hover:space-x-3 transition-all duration-300 pt-2">
                    <span>Learn More</span>
                    <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-premium">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Not Sure Which Service You Need?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Our color experts will assess your space and recommend the perfect painting solution for your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center space-x-2 bg-white text-primary border-2 border-primary px-6 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Phone" size={20} />
                <span>Call Now</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesQuickAccess;