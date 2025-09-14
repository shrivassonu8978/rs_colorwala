import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsSection = () => {
  const stats = [
    {
      id: 1,
      icon: 'Users',
      value: '500+',
      label: 'Happy Clients',
      description: 'Satisfied customers across residential and commercial projects',
      color: 'text-primary'
    },
    {
      id: 2,
      icon: 'Star',
      value: '4.9/5',
      label: 'Average Rating',
      description: 'Based on verified client reviews and testimonials',
      color: 'text-warning'
    },
    {
      id: 3,
      icon: 'RefreshCw',
      value: '85%',
      label: 'Repeat Clients',
      description: 'Clients who return for additional projects',
      color: 'text-accent'
    },
    {
      id: 4,
      icon: 'Award',
      value: '98%',
      label: 'Referral Rate',
      description: 'Clients who recommend RS Colorwala to others',
      color: 'text-brand-orange'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 mb-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-3">
          Trusted by Hundreds of Satisfied Clients
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Our commitment to quality and customer satisfaction has earned us the trust of homeowners and businesses throughout the region.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats?.map((stat) => (
          <div key={stat?.id} className="text-center group">
            <div className="bg-white rounded-xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 group-hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-${stat?.color?.replace('text-', '')}/10 to-${stat?.color?.replace('text-', '')}/20 flex items-center justify-center mx-auto mb-4`}>
                <Icon name={stat?.icon} size={24} className={stat?.color} />
              </div>
              <div className="text-3xl font-bold text-text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat?.value}
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{stat?.label}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{stat?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;