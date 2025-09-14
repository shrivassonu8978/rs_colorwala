import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ClientSuccessStories = () => {
  const [selectedStory, setSelectedStory] = useState(0);

  const successStories = [
    {
      id: 1,
      clientName: "Sarah & Michael Thompson",
      location: "Suburban Family Home",
      projectType: "Whole Home Color Transformation",
      challenge: "Their 1990s home felt outdated and disconnected. Each room was a different color with no flow, making the space feel choppy and small.",
      solution: "We created a cohesive color palette using warm neutrals as the base with carefully chosen accent colors that flow from room to room.",
      results: [
        "Home feels 30% larger and more cohesive",
        "Increased natural light reflection by 40%",
        "Property value increased by $15,000",
        "Family spends more time in common areas"
      ],
      testimonial: `"RS Colorwala didn't just paint our house – they transformed how we live in it. The color consultation was incredible. They helped us understand how colors would affect our daily mood and the flow between rooms. Now our home feels like a peaceful retreat instead of a chaotic mix of random colors. Our friends constantly ask who did our painting because the transformation is so dramatic."`,
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      colorPalette: ["#F8F6F3", "#E6DDD4", "#2563EB", "#10B981", "#F97316"],
      duration: "5 days",
      investment: "$4,200"
    },
    {
      id: 2,
      clientName: "Jennifer Martinez",
      location: "Downtown Condo",
      projectType: "Modern Color Consultation",
      challenge: "Small condo felt cramped and dark. Jennifer worked from home and needed colors that would boost productivity while maintaining a relaxing atmosphere.",
      solution: "We used light, cool colors to maximize the sense of space and strategically placed warm accents to create energy zones for work and relaxation.",
      results: [
        "Space feels 50% larger and brighter",
        "Work productivity increased significantly",
        "Better sleep quality in bedroom",
        "Entertaining confidence boosted"
      ],
      testimonial: `"As someone who works from home, I needed colors that would help me focus during the day but relax in the evening. The color psychology consultation was eye-opening. They explained how different colors would affect my mood and productivity. The transformation exceeded my expectations – my small condo now feels like a spacious, modern retreat."`,
      beforeImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      colorPalette: ["#FFFFFF", "#E6F3FF", "#F0F8E6", "#64748B", "#FCD34D"],
      duration: "3 days",
      investment: "$2,800"
    },
    {
      id: 3,
      clientName: "Robert & Linda Chen",
      location: "Historic Victorian Home",
      projectType: "Heritage Color Restoration",
      challenge: "Beautiful Victorian home had been painted in modern colors that clashed with its architectural character. The couple wanted to honor the home's history while making it feel fresh.",
      solution: "We researched period-appropriate colors and created a palette that honors the Victorian era while incorporating modern color psychology principles.",
      results: [
        "Restored authentic Victorian character",
        "Increased curb appeal dramatically",
        "Featured in local historic home tour",
        "Neighbors complimented the transformation"
      ],
      testimonial: `"We bought this Victorian home because we loved its character, but previous owners had painted it in colors that just didn't fit. RS Colorwala's expertise in historic color palettes was exactly what we needed. They educated us about period-appropriate colors while ensuring the home felt fresh and livable for modern life. The result is stunning – our home now looks like it belongs in a magazine while honoring its 1890s heritage."`,
      beforeImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop",
      colorPalette: ["#8B4513", "#DEB887", "#2F4F4F", "#800020", "#F5DEB3"],
      duration: "7 days",
      investment: "$6,500"
    },
    {
      id: 4,
      clientName: "David Kim",
      location: "Modern Townhouse",
      projectType: "Stress-Relief Color Therapy",
      challenge: "High-stress executive needed his home to be a sanctuary. Previous bright colors were energizing but prevented relaxation after long work days.",
      solution: "We designed a color scheme based on stress-reduction research, using scientifically-proven calming colors while maintaining sophistication.",
      results: [
        "Stress levels decreased noticeably at home",
        "Sleep quality improved significantly",
        "Home became true relaxation sanctuary",
        "Guests comment on peaceful atmosphere"
      ],
      testimonial: `"My job is incredibly stressful, and I needed my home to be a place where I could truly unwind. The color psychology consultation was fascinating – I learned how my previous bright colors were actually keeping me in 'work mode' even at home. The new calming palette has made such a difference. I sleep better, feel more relaxed, and actually look forward to coming home. It's like having a spa retreat in my own house."`,
      beforeImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      colorPalette: ["#F5F0FF", "#E6F3FF", "#F0F8E6", "#F8F6F3", "#E6E6FA"],
      duration: "4 days",
      investment: "$3,600"
    }
  ];

  const currentStory = successStories?.[selectedStory];

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="MessageSquare" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Client Success Stories</h3>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Real transformations from real clients. See how expert color consultation 
          has improved lives, increased property values, and created dream spaces.
        </p>
      </div>
      <div className="p-8">
        {/* Story Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {successStories?.map((story, index) => (
              <button
                key={story?.id}
                onClick={() => setSelectedStory(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedStory === index
                    ? 'bg-primary text-white shadow-soft'
                    : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-text-primary'
                }`}
              >
                {story?.clientName?.split(' ')?.[0]} {story?.clientName?.split(' ')?.[story?.clientName?.split(' ')?.length - 1]}
              </button>
            ))}
          </div>
        </div>

        {/* Story Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Story Details */}
          <div>
            <div className="mb-6">
              <h4 className="text-xl font-bold text-text-primary mb-2">{currentStory?.clientName}</h4>
              <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-4">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{currentStory?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{currentStory?.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="DollarSign" size={14} />
                  <span>{currentStory?.investment}</span>
                </div>
              </div>
              <div className="bg-primary/10 rounded-lg px-3 py-1 inline-block">
                <span className="text-sm font-medium text-primary">{currentStory?.projectType}</span>
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="space-y-6 mb-6">
              <div>
                <h5 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Icon name="AlertCircle" size={16} className="mr-2 text-warning" />
                  The Challenge
                </h5>
                <p className="text-sm text-text-secondary">{currentStory?.challenge}</p>
              </div>
              
              <div>
                <h5 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Icon name="Lightbulb" size={16} className="mr-2 text-accent" />
                  Our Solution
                </h5>
                <p className="text-sm text-text-secondary">{currentStory?.solution}</p>
              </div>
            </div>

            {/* Results */}
            <div className="bg-accent/10 rounded-xl p-4">
              <h5 className="font-semibold text-text-primary mb-3 flex items-center">
                <Icon name="TrendingUp" size={16} className="mr-2 text-accent" />
                Transformation Results
              </h5>
              <div className="space-y-2">
                {currentStory?.results?.map((result, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Before/After Images */}
          <div>
            <div className="space-y-4">
              <div>
                <h5 className="font-semibold text-text-primary mb-2">Before</h5>
                <div className="relative overflow-hidden rounded-xl shadow-soft">
                  <Image
                    src={currentStory?.beforeImage}
                    alt="Before transformation"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-warning text-white px-2 py-1 rounded text-xs font-medium">
                    Before
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="font-semibold text-text-primary mb-2">After</h5>
                <div className="relative overflow-hidden rounded-xl shadow-soft">
                  <Image
                    src={currentStory?.afterImage}
                    alt="After transformation"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-accent text-white px-2 py-1 rounded text-xs font-medium">
                    After
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette Used */}
        <div className="mb-8">
          <h5 className="font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Palette" size={18} className="mr-2 text-primary" />
            Color Palette Used
          </h5>
          <div className="flex space-x-2">
            {currentStory?.colorPalette?.map((color, index) => (
              <div key={index} className="flex-1 max-w-20">
                <div 
                  className="w-full h-12 rounded-lg shadow-soft border border-border"
                  style={{ backgroundColor: color }}
                ></div>
                <p className="text-xs text-text-secondary mt-1 text-center font-mono">{color}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client Testimonial */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 mb-8">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Quote" size={24} color="white" />
            </div>
            <div>
              <blockquote className="text-text-secondary italic mb-4">
                "{currentStory?.testimonial}"
              </blockquote>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <div>
                  <p className="font-semibold text-text-primary">{currentStory?.clientName}</p>
                  <p className="text-sm text-text-secondary">{currentStory?.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h5 className="text-lg font-semibold text-text-primary mb-4">
            Ready for Your Own Color Transformation?
          </h5>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their spaces with expert color consultation. 
            Let us help you create the perfect color palette for your unique lifestyle and space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Free Consultation
            </Button>
            <Button
              variant="outline"
              iconName="MessageSquare"
              iconPosition="left"
            >
              Read More Success Stories
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientSuccessStories;