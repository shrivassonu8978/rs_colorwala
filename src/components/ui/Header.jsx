import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'Services', path: '/services-overview', icon: 'Wrench' },
    { name: 'About', path: '/about-rs-colorwala', icon: 'Users' },
    { name: 'Color Consultation', path: '/color-consultation', icon: 'Palette' },
  ];

  const secondaryItems = [
    { name: 'Contact', path: '/contact', icon: 'Phone' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const isActivePath = (path) => location?.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-10 shadow-soft border-b border-border'
          : 'bg-white/90 backdrop-blur-10'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          {/* Logo Section */}
          <Link
            to="/homepage"
            className="flex items-center space-x-3 group transition-transform duration-300 hover:scale-105"
            onClick={closeMenu}
          >
            <div className="relative">
               <img
                 src="/assets/logo/rs.png"
                 alt="RS Colorwala Logo"
               className="w-20 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                 style={{
                   backgroundColor: 'transparent',
                   mixBlendMode: 'multiply',
                   filter: 'contrast(1.2)',
                   border: 'none',
                   outline: 'none',
                  width: '150px',
                  height: '80px',
                  padding:'5px 0px 0px 0px'
                  }}
               />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-muted group ${
                  isActivePath(item.path)
                    ? 'text-primary bg-primary/10 shadow-soft'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon
                  name={item.icon}
                  size={16}
                  className={`transition-colors duration-300 ${
                    isActivePath(item.path)
                      ? 'text-primary'
                      : 'text-text-secondary group-hover:text-text-primary'
                  }`}
                />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop Contact Link */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              <Icon name="Phone" size={16} />
              <span>Contact</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-muted transition-all duration-300"
            aria-label="Toggle menu"
          >
            <Icon
              name={isMenuOpen ? 'X' : 'Menu'}
              size={24}
              className="transition-transform duration-300"
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ease-out ${
            isMenuOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible'
          }`}
        >
          <div className="px-4 py-4 bg-white/95 backdrop-blur-10 border-t border-border">
            <nav className="space-y-2">
              {[...navigationItems, ...secondaryItems].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActivePath(item.path)
                      ? 'text-primary bg-primary/10 shadow-soft'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                  }`}
                >
                  <Icon
                    name={item.icon}
                    size={18}
                    className={`transition-colors duration-300 ${
                      isActivePath(item.path) ? 'text-primary' : 'text-text-secondary'
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
