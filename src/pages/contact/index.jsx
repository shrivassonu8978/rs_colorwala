import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import ContactForm from './components/ContactForm';
import LocationInfo from './components/LocationInfo';
import ResponseProcess from './components/ResponseProcess';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact RS Colorwala - Professional Painting Services | Free Consultation</title>
        <meta name="description" content="Contact RS Colorwala for professional painting services. Call (555) PAINT-RS for free consultation, color advice, and expert painting solutions in Colorville area." />
        <meta name="keywords" content="contact painter, painting consultation, RS Colorwala contact, professional painting services, free estimate, color consultation" />
        <meta property="og:title" content="Contact RS Colorwala - Professional Painting Services" />
        <meta property="og:description" content="Get in touch with RS Colorwala for expert painting services. Free consultations, responsive service, and professional results." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/contact" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Section */}
          <ContactHero />
          
          {/* Contact Form */}
          <div id="contact-form">
            <ContactForm />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Contact;