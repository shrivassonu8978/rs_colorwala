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