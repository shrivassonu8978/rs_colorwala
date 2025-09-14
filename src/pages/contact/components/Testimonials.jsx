import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Homeowner",
      location: "Colorville Heights",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `From the first phone call to project completion, RS Colorwala exceeded every expectation. They responded within an hour of my inquiry, scheduled a consultation the next day, and provided a detailed estimate that evening. The communication throughout the entire process was exceptional - I always knew what was happening and when.`,
      highlight: "Exceptional Communication",
      project: "Full Interior Repaint",
      date: "2 weeks ago"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Business Owner",
      location: "Downtown Colorville",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `As a restaurant owner, I needed painters who could work around our business hours and complete the job quickly without disrupting operations. RS Colorwala worked evenings and weekends, finished ahead of schedule, and the quality is outstanding. Their customer service made a stressful renovation much easier.`,
      highlight: "Flexible Scheduling",
      project: "Commercial Restaurant",
      date: "1 month ago"
    },
    {
      id: 3,
      name: "Jennifer Rodriguez",
      role: "Interior Designer",
      location: "Palette Hills",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `I work with many contractors, and RS Colorwala stands out for their professionalism and responsiveness. They return calls immediately, show up exactly when promised, and their color expertise has saved several of my client projects. I recommend them to all my clients without hesitation.`,
      highlight: "Professional Reliability",
      project: "Multiple Client Homes",
      date: "3 weeks ago"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Property Manager",
      location: "Spectrum Valley",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `Managing multiple properties means I need painters I can trust completely. RS Colorwala handles everything from initial estimates to final cleanup with minimal oversight needed. Their response time is incredible - usually within the hour - and they've never missed a deadline.`,
      highlight: "Dependable Service",
      project: "Multi-Property Portfolio",
      date: "1 week ago"
    }
  ];

  const communicationStats = [
    {
      icon: "Clock",
      stat: "< 2 Hours",
      label: "Average Response Time",
      description: "We respond to inquiries faster than 95% of contractors"
    },
    {
      icon: "Phone",
      stat: "98%",
      label: "First Call Resolution",
      description: "Most questions answered on the first conversation"
    },
    {
      icon: "MessageSquare",
      stat: "24/7",
      label: "Message Availability",
      description: "Leave messages anytime, we'll respond during business hours"
    },
    {
      icon: "Star",
      stat: "4.9/5",
      label: "Communication Rating",
      description: "Based on 200+ client reviews specifically about our service"
    }
  ];

  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            What Clients Say About Our Service
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients specifically say about our 
            communication, responsiveness, and customer service excellence.
          </p>
        </div>

        {/* Communication Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {communicationStats?.map((stat, index) => (
            <div key={index} className="bg-background rounded-xl p-6 text-center shadow-soft border border-border hover:shadow-premium transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={stat?.icon} size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat?.stat}
              </div>
              <div className="text-sm font-semibold text-text-primary mb-2">
                {stat?.label}
              </div>
              <div className="text-xs text-text-secondary">
                {stat?.description}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="bg-background rounded-xl p-6 shadow-soft border border-border hover:shadow-premium transition-all duration-300 group">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                      <Icon name="Check" size={12} color="white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">
                      {testimonial?.name}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {testimonial?.role} • {testimonial?.location}
                    </p>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
                  ))}
                </div>
              </div>

              {/* Highlight Badge */}
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                <Icon name="Award" size={14} />
                <span>{testimonial?.highlight}</span>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-text-secondary leading-relaxed mb-4">
                "{testimonial?.text}"
              </blockquote>

              {/* Footer */}
              <div className="flex items-center justify-between text-sm text-text-secondary pt-4 border-t border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Palette" size={14} />
                  <span>{testimonial?.project}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={14} />
                  <span>{testimonial?.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Experience Our Award-Winning Service
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who chose RS Colorwala for our exceptional 
              communication, reliability, and quality craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="tel:+1-555-PAINT-RS"
                className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Phone" size={20} />
                <span>Call for Free Consultation</span>
              </a>
              <a
                href="/services-overview"
                className="inline-flex items-center space-x-2 bg-transparent border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Icon name="ArrowRight" size={20} />
                <span>Read More Stories</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;