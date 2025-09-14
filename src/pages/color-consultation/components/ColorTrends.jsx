import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ColorTrends = () => {
  const [selectedCategory, setSelectedCategory] = useState('seasonal');

  const trendCategories = {
    seasonal: {
      name: 'Seasonal 2024',
      icon: 'Calendar',
      description: 'Colors that capture the essence of each season and work beautifully in our local climate.'
    },
    architectural: {
      name: 'Architectural Styles',
      icon: 'Building',
      description: 'Colors that complement popular local architectural styles and enhance curb appeal.'
    },
    interior: {
      name: 'Interior Trends',
      icon: 'Home',
      description: 'The latest interior color trends that create modern, sophisticated living spaces.'
    },
    wellness: {
      name: 'Wellness Colors',
      icon: 'Heart',
      description: 'Colors scientifically proven to enhance mood, productivity, and overall well-being.'
    }
  };

  const colorTrends = {
    seasonal: [
      {
        name: 'Winter Serenity',
        description: 'Cool, calming blues that reflect winter skies and create peaceful interiors.',
        palette: ['#E6F3FF', '#B3D9FF', '#80BFFF', '#4D9FFF', '#1A7FFF'],
        colorNames: ['Frost Blue', 'Sky Whisper', 'Winter Dawn', 'Arctic Blue', 'Deep Winter'],
        bestFor: 'Bedrooms, bathrooms, meditation spaces',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
        trend: 'up'
      },
      {
        name: 'Spring Awakening',
        description: 'Fresh greens that bring the renewal of spring indoors year-round.',
        palette: ['#F0F8E6', '#D9F2B3', '#B8E680', '#97DA4D', '#76CE1A'],
        colorNames: ['New Leaf', 'Spring Mist', 'Garden Fresh', 'Meadow Green', 'Vibrant Spring'],
        bestFor: 'Kitchens, home offices, living rooms',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
        trend: 'up'
      },
      {
        name: 'Summer Warmth',
        description: 'Warm, golden tones that capture the joy and energy of summer days.',
        palette: ['#FFF8E1', '#FFE6B3', '#FFD480', '#FFC24D', '#FFB01A'],
        colorNames: ['Sunshine', 'Golden Hour', 'Summer Glow', 'Warm Amber', 'Bright Gold'],
        bestFor: 'Dining rooms, entryways, social spaces',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        trend: 'stable'
      },
      {
        name: 'Autumn Comfort',
        description: 'Rich, earthy tones that create cozy, welcoming environments.',
        palette: ['#F5E6E1', '#E6B3A3', '#D78065', '#C84D27', '#B91A00'],
        colorNames: ['Warm Cream', 'Autumn Blush', 'Terracotta', 'Rust Red', 'Deep Ember'],
        bestFor: 'Living rooms, libraries, cozy nooks',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        trend: 'up'
      }
    ],
    architectural: [
      {
        name: 'Modern Farmhouse',
        description: 'Clean whites and soft grays that complement shiplap and natural wood.',
        palette: ['#FFFFFF', '#F8F6F3', '#E8E6E1', '#D0CCC7', '#B8B4AF'],
        colorNames: ['Pure White', 'Warm White', 'Soft Gray', 'Greige', 'Weathered Gray'],
        bestFor: 'Exteriors, trim, interior walls',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
        trend: 'up'
      },
      {
        name: 'Craftsman Classic',
        description: 'Rich, earthy tones that honor the craftsman tradition.',
        palette: ['#8B4513', '#A0522D', '#CD853F', '#DEB887', '#F5DEB3'],
        colorNames: ['Deep Brown', 'Saddle Brown', 'Peru', 'Burlywood', 'Wheat'],
        bestFor: 'Exterior siding, trim accents, interior features',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
        trend: 'stable'
      },
      {
        name: 'Contemporary Clean',
        description: 'Bold contrasts and clean lines for modern architectural styles.',
        palette: ['#000000', '#2C2C2C', '#808080', '#D3D3D3', '#FFFFFF'],
        colorNames: ['True Black', 'Charcoal', 'Medium Gray', 'Light Gray', 'Pure White'],
        bestFor: 'Modern exteriors, accent walls, trim',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
        trend: 'up'
      }
    ],
    interior: [
      {
        name: 'Warm Minimalism',
        description: 'Soft, warm neutrals that create calm, uncluttered spaces.',
        palette: ['#FAF7F2', '#F0EBE3', '#E6DDD4', '#DCD1C5', '#D2C5B6'],
        colorNames: ['Cream White', 'Linen', 'Mushroom', 'Taupe', 'Warm Beige'],
        bestFor: 'Living rooms, bedrooms, open concepts',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        trend: 'up'
      },
      {
        name: 'Jewel Tone Accents',
        description: 'Rich, saturated colors used as dramatic accent walls.',
        palette: ['#0F4C75', '#2E8B57', '#B8860B', '#8B4513', '#800080'],
        colorNames: ['Navy Blue', 'Forest Green', 'Dark Gold', 'Saddle Brown', 'Purple'],
        bestFor: 'Accent walls, dining rooms, studies',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        trend: 'up'
      }
    ],
    wellness: [
      {
        name: 'Stress Relief',
        description: 'Colors scientifically proven to reduce stress and promote relaxation.',
        palette: ['#E6F3FF', '#F0F8E6', '#F5F0FF', '#FFF8E1', '#F8F6F3'],
        colorNames: ['Calm Blue', 'Peaceful Green', 'Gentle Lavender', 'Soft Yellow', 'Warm Gray'],
        bestFor: 'Bedrooms, meditation spaces, bathrooms',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
        trend: 'up'
      },
      {
        name: 'Energy Boost',
        description: 'Energizing colors that promote focus and productivity.',
        palette: ['#FFE6E1', '#FFF8E1', '#E6F3FF', '#F0F8E6', '#F5E6FF'],
        colorNames: ['Coral Pink', 'Sunny Yellow', 'Sky Blue', 'Fresh Green', 'Soft Purple'],
        bestFor: 'Home offices, kitchens, workout spaces',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
        trend: 'stable'
      }
    ]
  };

  const currentTrends = colorTrends?.[selectedCategory] || [];

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="TrendingUp" size={32} color="white" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary mb-2">Color Trends 2024</h3>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover the latest color trends curated specifically for our local market. 
            These palettes consider regional architecture, climate, and lifestyle preferences.
          </p>
        </div>
      </div>
      {/* Category Navigation */}
      <div className="border-b border-border">
        <div className="flex overflow-x-auto scrollbar-hide">
          {Object.entries(trendCategories)?.map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-all duration-300 border-b-2 ${
                selectedCategory === key
                  ? 'text-primary border-primary bg-primary/5' :'text-text-secondary border-transparent hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={category?.icon} size={18} />
              <span>{category?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-8">
        {/* Category Description */}
        <div className="text-center mb-8">
          <h4 className="text-xl font-semibold text-text-primary mb-2">
            {trendCategories?.[selectedCategory]?.name}
          </h4>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {trendCategories?.[selectedCategory]?.description}
          </p>
        </div>

        {/* Trend Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {currentTrends?.map((trend, index) => (
            <div key={index} className="bg-muted rounded-xl overflow-hidden">
              {/* Trend Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={trend?.image}
                  alt={trend?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${
                    trend?.trend === 'up' ?'bg-accent text-white' :'bg-warning text-white'
                  }`}>
                    <Icon 
                      name={trend?.trend === 'up' ? 'TrendingUp' : 'Minus'} 
                      size={12} 
                    />
                    <span>{trend?.trend === 'up' ? 'Trending' : 'Stable'}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Trend Header */}
                <div className="mb-4">
                  <h5 className="text-lg font-bold text-text-primary mb-2">{trend?.name}</h5>
                  <p className="text-sm text-text-secondary">{trend?.description}</p>
                </div>

                {/* Color Palette */}
                <div className="mb-4">
                  <h6 className="text-sm font-semibold text-text-primary mb-3">Color Palette</h6>
                  <div className="flex space-x-2 mb-3">
                    {trend?.palette?.map((color, colorIndex) => (
                      <div key={colorIndex} className="flex-1">
                        <div 
                          className="w-full h-12 rounded-lg shadow-soft border border-border"
                          style={{ backgroundColor: color }}
                        ></div>
                        <p className="text-xs text-text-secondary mt-1 text-center">
                          {trend?.colorNames?.[colorIndex]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best For */}
                <div className="bg-white rounded-lg p-3 mb-4">
                  <p className="text-xs text-text-secondary">
                    <Icon name="Target" size={14} className="inline mr-1 text-primary" />
                    <strong>Best for:</strong> {trend?.bestFor}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors duration-300">
                    <Icon name="Heart" size={14} className="inline mr-1" />
                    Save Palette
                  </button>
                  <button className="flex-1 px-3 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium hover:bg-accent/20 transition-colors duration-300">
                    <Icon name="Share" size={14} className="inline mr-1" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trend Insights */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Lightbulb" size={20} className="mr-2 text-primary" />
            Local Color Insights
          </h4>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-text-secondary">
            <div>
              <h5 className="font-medium text-text-primary mb-2">Climate Considerations</h5>
              <p>Our local climate affects how colors fade and weather. We recommend UV-resistant formulations for south-facing exteriors.</p>
            </div>
            <div>
              <h5 className="font-medium text-text-primary mb-2">Architectural Harmony</h5>
              <p>Colors should complement the predominant architectural styles in your neighborhood while expressing your personal taste.</p>
            </div>
            <div>
              <h5 className="font-medium text-text-primary mb-2">Resale Value</h5>
              <p>Neutral base colors with trendy accents provide the best balance of personal expression and broad market appeal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorTrends;