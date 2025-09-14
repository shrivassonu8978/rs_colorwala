import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityImpact = () => {
  const communityProjects = [
    {
      id: 1,
      title: "Local School Beautification",
      location: "Riverside Elementary School",
      year: "2023",
      description: "Transformed the school's exterior with vibrant, educational murals and fresh paint, creating an inspiring learning environment for over 400 students.",
      impact: "Increased student engagement and community pride",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop",
      category: "Education"
    },
    {
      id: 2,
      title: "Community Center Renovation",
      location: "Downtown Community Center",
      year: "2022",
      description: "Donated materials and labor to refresh the community center's interior spaces, including meeting rooms and recreational areas.",
      impact: "Enhanced community gathering spaces for 1000+ residents",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
      category: "Community"
    },
    {
      id: 3,
      title: "Senior Housing Project",
      location: "Sunset Manor Assisted Living",
      year: "2023",
      description: "Provided pro-bono painting services to create calming, therapeutic color schemes in common areas and resident rooms.",
      impact: "Improved quality of life for 80+ senior residents",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
      category: "Healthcare"
    },
    {
      id: 4,
      title: "Local Business District Revitalization",
      location: "Main Street Business District",
      year: "2024",
      description: "Partnered with local businesses to refresh storefronts and create a cohesive, attractive business district appearance.",
      impact: "Increased foot traffic and business revenue by 25%",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      category: "Economic"
    }
  ];

  const partnerships = [
    {
      name: "Habitat for Humanity",
      role: "Painting Partner",
      description: "Regular volunteer painting services for new home construction",
      icon: "Home"
    },
    {
      name: "Local Food Bank",
      role: "Facility Maintenance",
      description: "Annual facility refresh and maintenance painting",
      icon: "Heart"
    },
    {
      name: "Youth Sports League",
      role: "Sponsor & Volunteer",
      description: "Equipment storage and facility painting support",
      icon: "Trophy"
    },
    {
      name: "Environmental Group",
      role: "Green Initiative Partner",
      description: "Promoting eco-friendly painting practices and materials",
      icon: "Leaf"
    }
  ];

  const impactStats = [
    {
      number: "25+",
      label: "Community Projects",
      description: "Completed since 2018"
    },
    {
      number: "$50K+",
      label: "Donated Services",
      description: "In materials and labor"
    },
    {
      number: "2000+",
      label: "Lives Impacted",
      description: "Through our community work"
    },
    {
      number: "15+",
      label: "Local Partnerships",
      description: "With community organizations"
    }
  ];

  const getCategoryColor = (category) => {
    const colorMap = {
      'Education': 'bg-primary text-white',
      'Community': 'bg-accent text-white',
      'Healthcare': 'bg-success text-white',
      'Economic': 'bg-brand-orange text-white'
    };
    return colorMap?.[category] || 'bg-primary text-white';
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Community Impact & Partnerships
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Beyond our commercial work, we're committed to giving back to the community that has supported us. Our local involvement reflects our belief that beautiful spaces should be accessible to everyone.
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {impactStats?.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-soft hover:shadow-premium transition-all duration-300">
              <div className="text-3xl font-bold text-primary mb-2">{stat?.number}</div>
              <div className="font-semibold text-text-primary mb-1">{stat?.label}</div>
              <div className="text-sm text-text-secondary">{stat?.description}</div>
            </div>
          ))}
        </div>

        {/* Community Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-12">Featured Community Projects</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {communityProjects?.map((project) => (
              <div key={project?.id} className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-premium transition-all duration-300">
                <div className="relative">
                  <Image
                    src={project?.image}
                    alt={project?.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(project?.category)}`}>
                      {project?.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-text-primary">
                    {project?.year}
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold text-text-primary mb-2">{project?.title}</h4>
                  <p className="text-sm text-primary font-medium mb-3">{project?.location}</p>
                  <p className="text-text-secondary mb-4 leading-relaxed">{project?.description}</p>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="TrendingUp" size={16} className="text-accent" />
                      <span className="text-sm font-semibold text-text-primary">Community Impact</span>
                    </div>
                    <p className="text-sm text-text-secondary">{project?.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partnerships */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-6">Community Partnerships</h3>
            <p className="text-text-secondary mb-8 leading-relaxed">
              We believe in building lasting relationships with local organizations to create positive change in our community. These partnerships allow us to contribute our skills where they're needed most.
            </p>
            
            <div className="space-y-4">
              {partnerships?.map((partnership, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-soft hover:shadow-premium transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={partnership?.icon} size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-primary">{partnership?.name}</h4>
                      <p className="text-sm text-primary font-medium">{partnership?.role}</p>
                      <p className="text-sm text-text-secondary">{partnership?.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop"
                alt="RS Colorwala team volunteering in community"
                className="w-full h-64 object-cover"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300&h=200&fit=crop"
                  alt="Community volunteer work"
                  className="w-full h-32 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=300&h=200&fit=crop"
                  alt="Local partnership event"
                  className="w-full h-32 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-brand-orange rounded-2xl p-8 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Us in Making a Difference</h3>
            <p className="text-lg opacity-90 mb-6">
              If you know of a community project that could benefit from our painting expertise, or if you'd like to partner with us on a local initiative, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
              >
                <Icon name="Mail" size={18} className="mr-2" />
                Suggest a Project
              </a>
              <a
                href="tel:+1234567890"
                className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors duration-300 inline-flex items-center justify-center"
              >
                <Icon name="Phone" size={18} className="mr-2" />
                Discuss Partnership
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityImpact;