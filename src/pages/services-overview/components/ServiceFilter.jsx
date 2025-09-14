import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceFilter = ({ onFilterChange, activeFilter }) => {
  const filterOptions = [
    {
      id: 'all',
      label: 'All Services',
      icon: 'Grid3X3',
      count: 12
    },
    {
      id: 'residential',
      label: 'Residential',
      icon: 'Home',
      count: 8
    },
    {
      id: 'commercial',
      label: 'Commercial',
      icon: 'Building',
      count: 4
    },
    {
      id: 'interior',
      label: 'Interior',
      icon: 'Sofa',
      count: 6
    },
    {
      id: 'exterior',
      label: 'Exterior',
      icon: 'TreePine',
      count: 4
    },
    {
      id: 'specialty',
      label: 'Specialty',
      icon: 'Sparkles',
      count: 2
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');

  return (
    <section className="py-12 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-4">
            Explore Our Services
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Filter by project type to find the perfect service for your needs. Each service includes detailed process information and transparent pricing.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
            />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300"
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {filterOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => onFilterChange(option?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeFilter === option?.id
                  ? 'bg-primary text-white shadow-premium'
                  : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon 
                name={option?.icon} 
                size={16} 
                className={activeFilter === option?.id ? 'text-white' : 'text-current'} 
              />
              <span>{option?.label}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                activeFilter === option?.id
                  ? 'bg-white/20 text-white' :'bg-text-secondary/10 text-text-secondary'
              }`}>
                {option?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Info" size={16} />
            <span>All services include free consultation and detailed quotes</span>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
            >
              Service Guide
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Calculator"
              iconPosition="left"
            >
              Price Calculator
            </Button>
          </div>
        </div>

        {/* Active Filter Display */}
        {activeFilter !== 'all' && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">
              <span>Showing {filterOptions?.find(f => f?.id === activeFilter)?.label} services</span>
              <button
                onClick={() => onFilterChange('all')}
                className="ml-2 hover:bg-primary/20 rounded-full p-1 transition-colors duration-200"
              >
                <Icon name="X" size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceFilter;