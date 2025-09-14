import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import TransformationCarousel from './components/TransformationCarousel';
import ServicesQuickAccess from './components/ServicesQuickAccess';
import ClientTestimonials from './components/ClientTestimonials';
import Footer from '../../components/ui/Footer';

const Homepage = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>RS Colorwala Pro - Premium Painting Services | Adding Colors, Adding Life</title>
        <meta 
          name="description" 
          content="Transform your space with RS Colorwala's premium painting services. Expert color consultation, interior & exterior painting, commercial projects. Licensed, insured, lifetime guarantee." 
        />
        <meta 
          name="keywords" 
          content="professional painting, interior painting, exterior painting, color consultation, commercial painting, residential painting, New Jersey painters, premium painting services" 
        />
        <meta property="og:title" content="RS Colorwala Pro - Premium Painting Services" />
        <meta property="og:description" content="Adding Colors, Adding Life - Professional painting services that transform your space into an inspiring environment." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rscolorwala.com/homepage" />
        <link rel="canonical" href="https://rscolorwala.com/homepage" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <HeroSection />

          {/* Featured Transformations */}
          <TransformationCarousel />

          {/* Services Quick Access */}
          <ServicesQuickAccess />


          {/* Client Testimonials */}
          <ClientTestimonials />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Homepage;