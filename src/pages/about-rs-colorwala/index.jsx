import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
// import CompanyTimeline from './components/CompanyTimeline';
import TeamSection from './components/TeamSection';
import PhilosophySection from './components/PhilosophySection';
import QualityCommitment from './components/QualityCommitment';
import CertificationsSection from './components/CertificationsSection';
import CommunityImpact from './components/CommunityImpact';
import BehindTheScenes from './components/BehindTheScenes';

const AboutRSColorwala = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About RS Colorwala - Professional Painting Services | Adding Colors, Adding Life</title>
        <meta name="description" content="Learn about RS Colorwala's journey from traditional painters to color transformation specialists. Meet our expert team, discover our philosophy, and see our commitment to quality and community." />
        <meta name="keywords" content="about RS Colorwala, professional painters, color specialists, painting company history, expert team, quality commitment" />
        <meta property="og:title" content="About RS Colorwala - Professional Painting Services" />
        <meta property="og:description" content="Discover the story behind RS Colorwala's transformation from traditional painters to premier color transformation specialists serving the community since 2018." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-rs-colorwala" />
      </Helmet>
      <Header />
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Company Timeline */}
        {/* <CompanyTimeline /> */}
        
        {/* Team Section */}
        <TeamSection />
        
        {/* Philosophy Section */}
        <PhilosophySection />
        
        {/* Quality Commitment */}
        <QualityCommitment />
        
        {/* Certifications Section */}
        <CertificationsSection />
        
        {/* Community Impact */}
        <CommunityImpact />
        
        {/* Behind the Scenes */}
        <BehindTheScenes />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutRSColorwala;