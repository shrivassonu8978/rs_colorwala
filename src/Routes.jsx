import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Contact from './pages/contact';
import AboutRSColorwala from './pages/about-rs-colorwala';
import ServicesOverview from './pages/services-overview';
import ColorConsultation from './pages/color-consultation';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutRSColorwala />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about-rs-colorwala" element={<AboutRSColorwala />} />
        <Route path="/services-overview" element={<ServicesOverview />} />
        <Route path="/color-consultation" element={<ColorConsultation />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
