import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ColorPersonalityQuiz from './components/ColorPersonalityQuiz';
import RoomColorGuide from './components/RoomColorGuide';
import LightingSimulator from './components/LightingSimulator';
import ConsultationProcess from './components/ConsultationProcess';
import ColorTrends from './components/ColorTrends';
import ColorPsychologyInsights from './components/ColorPsychologyInsights';
import ClientSuccessStories from './components/ClientSuccessStories';
import BookingIntegration from './components/BookingIntegration';

const ColorConsultation = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const navigationSections = [
    { id: 'overview', name: 'Overview', icon: 'Eye' },
    { id: 'quiz', name: 'Color Quiz', icon: 'HelpCircle' },
    { id: 'room-guide', name: 'Room Guide', icon: 'Home' },
    { id: 'lighting', name: 'Lighting Simulator', icon: 'Sun' },
    { id: 'process', name: 'Our Process', icon: 'ClipboardList' },
    { id: 'trends', name: 'Color Trends', icon: 'TrendingUp' },
    { id: 'psychology', name: 'Color Psychology', icon: 'Brain' },
    { id: 'success-stories', name: 'Success Stories', icon: 'MessageSquare' },
    { id: 'booking', name: 'Book Consultation', icon: 'Calendar' }
  ];

  const consultationBenefits = [
    {
      icon: 'Palette',
      title: 'Personalized Color Palettes',
      description: 'Custom color schemes designed specifically for your space, lifestyle, and preferences.'
    },
    {
      icon: 'Brain',
      title: 'Color Psychology Expertise',
      description: 'Scientific understanding of how colors affect mood, productivity, and well-being.'
    },
    {
      icon: 'Sun',
      title: 'Lighting Analysis',
      description: 'Professional assessment of how natural and artificial light affects color appearance.'
    },
    {
      icon: 'TrendingUp',
      title: 'Increased Property Value',
      description: 'Strategic color choices that enhance your home\'s market appeal and value.'
    },
    {
      icon: 'Shield',
      title: 'Avoid Costly Mistakes',
      description: 'Professional guidance prevents expensive color choices you\'ll regret later.'
    },
    {
      icon: 'Clock',
      title: 'Save Time & Stress',
      description: 'Skip the overwhelming process of choosing colors and let experts guide you.'
    }
  ];

  const seasonalRecommendations = [
    {
      season: 'Winter 2024',
      colors: ['Frost Blue', 'Arctic White', 'Charcoal Gray', 'Deep Navy'],
      palette: ['#E6F3FF', '#F8FAFC', '#374151', '#1E3A8A'],
      description: 'Cool, serene colors that create peaceful winter sanctuaries.'
    },
    {
      season: 'Spring 2024',
      colors: ['Fresh Green', 'Soft Yellow', 'Blush Pink', 'Cream White'],
      palette: ['#F0F8E6', '#FFF8E1', '#F5E6E8', '#FFF8F0'],
      description: 'Refreshing colors that bring the renewal of spring indoors.'
    }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Color Consultation - Expert Color Psychology & Design | RS Colorwala Pro</title>
        <meta name="description" content="Professional color consultation services combining color psychology, lighting analysis, and personalized design. Transform your space with expert color guidance from RS Colorwala." />
        <meta name="keywords" content="color consultation, color psychology, interior design, paint colors, lighting analysis, home design" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Icon name="Sparkles" size={16} />
                  <span>Color Psychology Experts</span>
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
                  Transform Your Space with 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> Expert Color Consultation</span>
                </h1>
                
                <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                  Discover how the right colors can enhance your mood, increase productivity, and create the perfect atmosphere for your lifestyle. Our color psychology experts guide you through every decision.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="Calendar"
                    iconPosition="left"
                    onClick={() => scrollToSection('booking')}
                  >
                    Book Free Consultation
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Play"
                    iconPosition="left"
                    onClick={() => scrollToSection('quiz')}
                  >
                    Take Color Quiz
                  </Button>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} className="text-accent" />
                    <span>500+ Happy Clients</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={16} className="text-accent" />
                    <span>4.9/5 Rating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Award" size={16} className="text-accent" />
                    <span>Certified Experts</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-soft"></div>
                    <div className="h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl shadow-soft"></div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl shadow-soft"></div>
                    <div className="h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl shadow-soft"></div>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-premium">
                    <div className="text-center">
                      <Icon name="Palette" size={32} className="text-primary mx-auto mb-2" />
                      <p className="text-sm font-medium text-text-primary">Color Psychology</p>
                      <p className="text-xs text-text-secondary">Expert Guidance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Menu */}
        <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex overflow-x-auto scrollbar-hide py-4">
              {navigationSections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => scrollToSection(section?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 mr-2 ${
                    activeSection === section?.id
                      ? 'bg-primary text-white shadow-soft'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={section?.icon} size={16} />
                  <span>{section?.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section id="overview" className="py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Why Color Consultation Matters
              </h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Colors profoundly impact our emotions, productivity, and overall well-being. 
                Our expert consultation ensures your space supports your lifestyle and goals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {consultationBenefits?.map((benefit, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-premium transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4">
                    <Icon name={benefit?.icon} size={24} color="white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-3">{benefit?.title}</h3>
                  <p className="text-text-secondary">{benefit?.description}</p>
                </div>
              ))}
            </div>

            {/* Seasonal Recommendations Preview */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">
                Seasonal Color Recommendations
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {seasonalRecommendations?.map((season, index) => (
                  <div key={index} className="bg-white rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-text-primary mb-3">{season?.season}</h4>
                    <p className="text-text-secondary mb-4">{season?.description}</p>
                    <div className="flex space-x-2 mb-3">
                      {season?.palette?.map((color, colorIndex) => (
                        <div key={colorIndex} className="flex-1">
                          <div 
                            className="w-full h-12 rounded-lg shadow-soft border border-border"
                            style={{ backgroundColor: color }}
                          ></div>
                          <p className="text-xs text-text-secondary mt-1 text-center">
                            {season?.colors?.[colorIndex]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Color Personality Quiz Section */}
        <section id="quiz" className="py-16 bg-muted">
          <div className="max-w-4xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Discover Your Color Personality
              </h2>
              <p className="text-xl text-text-secondary">
                Take our scientifically-designed quiz to understand your color preferences and 
                get personalized recommendations for your space.
              </p>
            </div>
            <ColorPersonalityQuiz />
          </div>
        </section>

        {/* Room Color Guide Section */}
        <section id="room-guide" className="py-16">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Room-by-Room Color Guide
              </h2>
              <p className="text-xl text-text-secondary">
                Understand how different colors affect each room's function and atmosphere. 
                Get expert recommendations for every space in your home.
              </p>
            </div>
            <RoomColorGuide />
          </div>
        </section>

        {/* Lighting Simulator Section */}
        <section id="lighting" className="py-16 bg-muted">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Lighting Simulator
              </h2>
              <p className="text-xl text-text-secondary">
                See how your chosen colors will look under different lighting conditions. 
                Lighting dramatically affects color appearance throughout the day.
              </p>
            </div>
            <LightingSimulator />
          </div>
        </section>

        {/* Consultation Process Section */}
        <section id="process" className="py-16">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Our Consultation Process
              </h2>
              <p className="text-xl text-text-secondary">
                Our systematic approach ensures you get the perfect colors for your space, 
                lifestyle, and vision. Every consultation is tailored to your unique needs.
              </p>
            </div>
            <ConsultationProcess />
          </div>
        </section>

        {/* Color Trends Section */}
        <section id="trends" className="py-16 bg-muted">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                2024 Color Trends
              </h2>
              <p className="text-xl text-text-secondary">
                Stay current with the latest color trends curated specifically for our local market. 
                These palettes consider regional architecture, climate, and lifestyle preferences.
              </p>
            </div>
            <ColorTrends />
          </div>
        </section>

        {/* Color Psychology Section */}
        <section id="psychology" className="py-16">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Color Psychology Insights
              </h2>
              <p className="text-xl text-text-secondary">
                Understand the science behind color psychology. Learn how different colors 
                affect emotions, behavior, and well-being to make informed decisions.
              </p>
            </div>
            <ColorPsychologyInsights />
          </div>
        </section>

        {/* Success Stories Section */}
        <section id="success-stories" className="py-16 bg-muted">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Client Success Stories
              </h2>
              <p className="text-xl text-text-secondary">
                Real transformations from real clients. See how expert color consultation 
                has improved lives, increased property values, and created dream spaces.
              </p>
            </div>
            <ClientSuccessStories />
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="py-16">
          <div className="max-w-4xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Book Your Color Consultation
              </h2>
              <p className="text-xl text-text-secondary">
                Ready to transform your space? Schedule your personalized color consultation today. 
                Choose between in-home or virtual options to get expert guidance.
              </p>
            </div>
            <BookingIntegration />
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent">
          <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join hundreds of satisfied clients who have discovered the power of expert color consultation. 
              Let us help you create the perfect atmosphere for your lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                iconName="Phone"
                iconPosition="left"
              >
                Call (555) 123-4567
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="MessageSquare"
                iconPosition="left"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Get Free Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default ColorConsultation;