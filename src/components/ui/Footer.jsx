import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/homepage' },
    { name: 'Services', path: '/services-overview' },
    { name: 'About Us', path: '/about-rs-colorwala' },
    { name: 'Color Consultation', path: '/color-consultation' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { icon: 'Instagram', href: '#', label: 'Instagram', color: 'hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600' },
    { icon: 'Facebook', href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: 'Whatsapp', href: '#', label: 'WhatsApp', color: 'hover:bg-green-500' },
    { icon: 'Linkedin', href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' }
  ];

  const services = [
    'Interior Painting',
    'Exterior Painting',
    'Color Consultation',
    'Commercial Painting',
    'Residential Painting',
    'Cabinet Refinishing'
  ];

  const contactInfo = [
    { icon: 'Phone', text: '+918799642213', href: 'tel:+918799642213' },
    { icon: 'Mail', text: 'shrivassonu8978@gmail.com', href: 'mailto:shrivassonu8978@gmail.com'},
    { icon: 'MapPin', text: 'Hariom Appartment, Gota Ahmedabad, Gujarat, India', href: 'https://maps.google.com/maps?q=Hariom+Appartment,+Gota,+Ahmedabad,+Gujarat,+India' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      
      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">RS Colorwala</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Professional painting services that transform your space with quality, 
                creativity, and attention to detail. Your trusted partner for all painting needs.
              </p>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`group relative w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${social.color}`}
                  >
                    <Icon name={social.icon} size={20} />
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {social.label}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links - Hidden on mobile */}
          <div className="hidden md:block space-y-6">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center space-x-3 text-slate-300 hover:text-white transition-all duration-300 hover:translate-x-2 transform"
                >
                  <div className="w-2 h-2 bg-primary rounded-full group-hover:bg-white transition-colors duration-300"></div>
                  <span>{link.name}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Services - Hidden on mobile */}
          <div className="hidden md:block space-y-6">
            <h4 className="text-lg font-semibold text-white">Our Services</h4>
            <div className="grid grid-cols-1 gap-2">
              {services.map((service, index) => (
                <span
                  key={index}
                  className="text-slate-300 text-sm hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  target={contact.icon === 'MapPin' ? '_blank' : '_self'}
                  rel={contact.icon === 'MapPin' ? 'noopener noreferrer' : ''}
                  className="flex items-start space-x-3 text-slate-300 hover:text-white transition-all duration-300 group"
                >
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-300 flex-shrink-0 mt-1">
                    <Icon name={contact.icon} size={16} />
                  </div>
                  <span className={`text-sm leading-relaxed ${contact.icon === 'MapPin' ? 'hover:underline cursor-pointer' : ''}`}>
                    {contact.text}
                  </span>
                  {contact.icon === 'MapPin' && (
                    <Icon name="ExternalLink" size={14} className="text-slate-400 group-hover:text-white transition-colors duration-300 mt-1" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
