import React from 'react';

import Button from '../../../components/ui/Button';

const StoryFilter = ({ filters, activeFilter, onFilterChange, sortBy, onSortChange }) => {
  const filterOptions = [
    { key: 'all', label: 'All Stories', icon: 'Grid3X3', count: filters?.all },
    { key: 'residential', label: 'Home Projects', icon: 'Home', count: filters?.residential },
    { key: 'commercial', label: 'Business Projects', icon: 'Building2', count: filters?.commercial },
    { key: 'property', label: 'Property Makeovers', icon: 'MapPin', count: filters?.property }
  ];

  const sortOptions = [
    { key: 'recent', label: 'Most Recent', icon: 'Clock' },
    { key: 'rating', label: 'Highest Rated', icon: 'Star' },
    { key: 'value', label: 'Project Value', icon: 'DollarSign' }
  ];

  return (
    <div className="bg-card rounded-xl shadow-soft p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Filter Options */}
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map((option) => (
            <Button
              key={option?.key}
              variant={activeFilter === option?.key ? 'default' : 'outline'}
              size="sm"
              iconName={option?.icon}
              iconPosition="left"
              onClick={() => onFilterChange(option?.key)}
              className="flex items-center space-x-2"
            >
              <span>{option?.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeFilter === option?.key 
                  ? 'bg-white/20 text-white' :'bg-muted text-text-secondary'
              }`}>
                {option?.count}
              </span>
            </Button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">Sort by:</span>
          <div className="flex space-x-1">
            {sortOptions?.map((option) => (
              <Button
                key={option?.key}
                variant={sortBy === option?.key ? 'default' : 'ghost'}
                size="sm"
                iconName={option?.icon}
                iconPosition="left"
                onClick={() => onSortChange(option?.key)}
              >
                {option?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Active Filter Info */}
      {activeFilter !== 'all' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Showing {filters?.[activeFilter]} {activeFilter} stories
            </p>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              iconPosition="left"
              onClick={() => onFilterChange('all')}
              className="text-xs"
            >
              Clear Filter
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryFilter;