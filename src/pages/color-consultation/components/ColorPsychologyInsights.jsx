import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ColorPsychologyInsights = () => {
  const [selectedColor, setSelectedColor] = useState('blue');

  const colorPsychology = {
    blue: {
      name: 'Blue',
      hex: '#2563EB',
      category: 'Cool',
      mood: 'Calm & Trustworthy',
      description: 'Blue is the most universally loved color, associated with trust, stability, and tranquility.',
      psychologicalEffects: [
        'Lowers blood pressure and heart rate',
        'Enhances focus and mental clarity',
        'Promotes feelings of security and trust',
        'Reduces stress and anxiety levels',
        'Encourages honest communication'
      ],
      bestRooms: ['Bedrooms', 'Home Offices', 'Bathrooms', 'Meditation Spaces'],
      avoidIn: ['Dining Rooms (can suppress appetite)', 'Kitchens (may feel cold)'],
      culturalMeaning: 'In Western cultures, blue represents reliability and professionalism. It\'s often used in corporate settings.',
      designTips: [
        'Use lighter blues in small spaces to create openness',
        'Pair with warm whites to prevent coldness',
        'Navy blue adds sophistication to any room',
        'Combine with natural wood for balance'
      ],
      shades: [
        { name: 'Powder Blue', hex: '#B0E0E6', use: 'Nurseries, bathrooms' },
        { name: 'Sky Blue', hex: '#87CEEB', use: 'Living rooms, bedrooms' },
        { name: 'Royal Blue', hex: '#4169E1', use: 'Accent walls, studies' },
        { name: 'Navy Blue', hex: '#000080', use: 'Formal spaces, exteriors' }
      ]
    },
    green: {
      name: 'Green',
      hex: '#10B981',
      category: 'Cool',
      mood: 'Balanced & Refreshing',
      description: 'Green represents nature, growth, and harmony, creating the most restful color for the human eye.',
      psychologicalEffects: [
        'Reduces eye strain and fatigue',
        'Promotes balance and harmony',
        'Enhances creativity and concentration',
        'Connects us with nature and outdoors',
        'Encourages feelings of renewal and growth'
      ],
      bestRooms: ['Living Rooms', 'Home Offices', 'Kitchens', 'Sunrooms'],
      avoidIn: ['Small, dark spaces (can feel overwhelming)', 'North-facing rooms (may appear muddy)'],
      culturalMeaning: 'Green symbolizes prosperity, nature, and good luck in many cultures. It\'s associated with health and wellness.',
      designTips: [
        'Sage green creates a sophisticated, calming atmosphere',
        'Forest green adds richness and depth',
        'Pair with natural materials like wood and stone',
        'Use plants to enhance the natural connection'
      ],
      shades: [
        { name: 'Mint Green', hex: '#98FB98', use: 'Bathrooms, bedrooms' },
        { name: 'Sage Green', hex: '#9CAF88', use: 'Living rooms, studies' },
        { name: 'Forest Green', hex: '#228B22', use: 'Accent walls, libraries' },
        { name: 'Emerald Green', hex: '#50C878', use: 'Dining rooms, entryways' }
      ]
    },
    yellow: {
      name: 'Yellow',
      hex: '#FCD34D',
      category: 'Warm',
      mood: 'Cheerful & Energizing',
      description: 'Yellow is the color of sunshine and happiness, stimulating mental activity and generating muscle energy.',
      psychologicalEffects: [
        'Stimulates mental activity and memory',
        'Increases energy and enthusiasm',
        'Promotes optimism and confidence',
        'Enhances communication and creativity',
        'Can improve concentration when used moderately'
      ],
      bestRooms: ['Kitchens', 'Dining Rooms', 'Home Offices', 'Entryways'],
      avoidIn: ['Bedrooms (can be too stimulating)', 'Large doses (may cause anxiety)'],
      culturalMeaning: 'Yellow represents joy, wisdom, and enlightenment. In some cultures, it symbolizes wealth and prosperity.',
      designTips: [
        'Use soft yellows for a gentle, welcoming feel',
        'Bright yellows work well as accent colors',
        'Pair with gray or white to prevent overwhelming',
        'Natural light enhances yellow\'s positive effects'
      ],
      shades: [
        { name: 'Cream Yellow', hex: '#FFFDD0', use: 'Bedrooms, living rooms' },
        { name: 'Butter Yellow', hex: '#FFFF8B', use: 'Kitchens, breakfast nooks' },
        { name: 'Golden Yellow', hex: '#FFD700', use: 'Accent walls, dining rooms' },
        { name: 'Mustard Yellow', hex: '#FFDB58', use: 'Studies, creative spaces' }
      ]
    },
    red: {
      name: 'Red',
      hex: '#EF4444',
      category: 'Warm',
      mood: 'Passionate & Energetic',
      description: 'Red is the most emotionally intense color, stimulating excitement, passion, and energy.',
      psychologicalEffects: [
        'Increases heart rate and blood pressure',
        'Stimulates appetite and conversation',
        'Enhances physical energy and urgency',
        'Promotes feelings of warmth and comfort',
        'Can trigger strong emotional responses'
      ],
      bestRooms: ['Dining Rooms', 'Living Rooms', 'Entryways', 'Exercise Rooms'],
      avoidIn: ['Bedrooms (too stimulating for sleep)', 'Small spaces (can feel overwhelming)'],
      culturalMeaning: 'Red symbolizes power, passion, and good fortune in many cultures. It\'s often used in celebrations.',
      designTips: [
        'Use red as an accent color rather than dominant',
        'Deep reds create elegance and sophistication',
        'Pair with neutral colors to balance intensity',
        'Consider the room\'s lighting when choosing red tones'
      ],
      shades: [
        { name: 'Blush Pink', hex: '#FFB6C1', use: 'Bedrooms, nurseries' },
        { name: 'Coral Red', hex: '#FF7F50', use: 'Living rooms, dining rooms' },
        { name: 'Crimson Red', hex: '#DC143C', use: 'Accent walls, formal spaces' },
        { name: 'Burgundy', hex: '#800020', use: 'Libraries, wine cellars' }
      ]
    },
    purple: {
      name: 'Purple',
      hex: '#8B5CF6',
      category: 'Cool',
      mood: 'Luxurious & Creative',
      description: 'Purple combines the stability of blue with the energy of red, representing luxury, creativity, and spirituality.',
      psychologicalEffects: [
        'Stimulates imagination and creativity',
        'Promotes introspection and meditation',
        'Creates feelings of luxury and sophistication',
        'Enhances artistic and spiritual awareness',
        'Can be calming in lighter shades'
      ],
      bestRooms: ['Bedrooms', 'Creative Spaces', 'Meditation Rooms', 'Powder Rooms'],
      avoidIn: ['Large areas (can be overwhelming)', 'Children\'s play areas (may be too intense)'],
      culturalMeaning: 'Purple has historically been associated with royalty, nobility, and spiritual enlightenment.',
      designTips: [
        'Lavender creates a soothing, spa-like atmosphere',
        'Deep purples add drama and sophistication',
        'Pair with silver or gold accents for luxury',
        'Use sparingly as it can dominate a space'
      ],
      shades: [
        { name: 'Lavender', hex: '#E6E6FA', use: 'Bedrooms, bathrooms' },
        { name: 'Lilac', hex: '#C8A2C8', use: 'Nurseries, powder rooms' },
        { name: 'Royal Purple', hex: '#7851A9', use: 'Accent walls, studies' },
        { name: 'Plum', hex: '#8E4585', use: 'Formal dining, libraries' }
      ]
    },
    orange: {
      name: 'Orange',
      hex: '#F97316',
      category: 'Warm',
      mood: 'Enthusiastic & Friendly',
      description: 'Orange combines the energy of red with the happiness of yellow, creating warmth and enthusiasm.',
      psychologicalEffects: [
        'Stimulates activity and social interaction',
        'Increases appetite and metabolism',
        'Promotes enthusiasm and spontaneity',
        'Creates feelings of warmth and comfort',
        'Enhances emotional expression and creativity'
      ],
      bestRooms: ['Kitchens', 'Dining Rooms', 'Exercise Rooms', 'Social Spaces'],
      avoidIn: ['Bedrooms (too energizing)', 'Work spaces requiring deep concentration'],
      culturalMeaning: 'Orange represents enthusiasm, creativity, and determination. It\'s associated with autumn and harvest.',
      designTips: [
        'Peach tones create warmth without overwhelming',
        'Burnt orange adds sophistication and depth',
        'Use as accent color with neutral backgrounds',
        'Pairs beautifully with blues and greens'
      ],
      shades: [
        { name: 'Peach', hex: '#FFCBA4', use: 'Bedrooms, living rooms' },
        { name: 'Coral', hex: '#FF7F50', use: 'Kitchens, dining rooms' },
        { name: 'Burnt Orange', hex: '#CC5500', use: 'Accent walls, studies' },
        { name: 'Tangerine', hex: '#FF8C00', use: 'Exercise rooms, playrooms' }
      ]
    }
  };

  const colorOptions = Object.keys(colorPsychology);
  const currentColor = colorPsychology?.[selectedColor];

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Brain" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Color Psychology Insights</h3>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Understand how colors affect emotions, behavior, and well-being. 
          Make informed decisions that enhance your daily life and space functionality.
        </p>
      </div>
      <div className="p-8">
        {/* Color Selection */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-text-primary mb-4 text-center">
            Explore Color Psychology
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {colorOptions?.map((color) => {
              const colorData = colorPsychology?.[color];
              return (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    selectedColor === color
                      ? 'ring-4 ring-offset-2 shadow-soft scale-105'
                      : 'hover:scale-105 hover:shadow-soft'
                  }`}
                  style={{ 
                    backgroundColor: selectedColor === color ? colorData?.hex : `${colorData?.hex}20`,
                    color: selectedColor === color ? 'white' : colorData?.hex,
                    ringColor: selectedColor === color ? colorData?.hex : 'transparent'
                  }}
                >
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: colorData?.hex }}
                  ></div>
                  <span className="font-medium">{colorData?.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Analysis */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Color Overview */}
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div 
                className="w-20 h-20 rounded-2xl shadow-soft border border-border"
                style={{ backgroundColor: currentColor?.hex }}
              ></div>
              <div>
                <h5 className="text-2xl font-bold text-text-primary">{currentColor?.name}</h5>
                <p className="text-text-secondary">{currentColor?.category} Color</p>
                <p className="text-sm font-medium" style={{ color: currentColor?.hex }}>
                  {currentColor?.mood}
                </p>
              </div>
            </div>
            
            <p className="text-text-secondary mb-6">{currentColor?.description}</p>
            
            <div className="bg-muted rounded-xl p-4 mb-6">
              <h6 className="font-semibold text-text-primary mb-2 flex items-center">
                <Icon name="Globe" size={16} className="mr-2 text-accent" />
                Cultural Significance
              </h6>
              <p className="text-sm text-text-secondary">{currentColor?.culturalMeaning}</p>
            </div>
          </div>

          {/* Psychological Effects */}
          <div>
            <h6 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
              <Icon name="Heart" size={20} className="mr-2 text-primary" />
              Psychological Effects
            </h6>
            <div className="space-y-3 mb-6">
              {currentColor?.psychologicalEffects?.map((effect, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{effect}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Room Recommendations */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Best Rooms */}
          <div className="bg-accent/10 rounded-xl p-6">
            <h6 className="font-semibold text-text-primary mb-4 flex items-center">
              <Icon name="ThumbsUp" size={18} className="mr-2 text-accent" />
              Best Rooms for {currentColor?.name}
            </h6>
            <div className="space-y-2">
              {currentColor?.bestRooms?.map((room, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Home" size={14} className="text-accent" />
                  <span className="text-sm text-text-secondary">{room}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Avoid In */}
          <div className="bg-warning/10 rounded-xl p-6">
            <h6 className="font-semibold text-text-primary mb-4 flex items-center">
              <Icon name="AlertTriangle" size={18} className="mr-2 text-warning" />
              Use Carefully In
            </h6>
            <div className="space-y-2">
              {currentColor?.avoidIn?.map((situation, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Icon name="AlertCircle" size={14} className="text-warning mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{situation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Color Shades */}
        <div className="mb-8">
          <h6 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Palette" size={20} className="mr-2 text-primary" />
            {currentColor?.name} Shade Variations
          </h6>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentColor?.shades?.map((shade, index) => (
              <div key={index} className="bg-muted rounded-xl p-4">
                <div 
                  className="w-full h-16 rounded-lg shadow-soft border border-border mb-3"
                  style={{ backgroundColor: shade?.hex }}
                ></div>
                <h6 className="font-medium text-text-primary mb-1">{shade?.name}</h6>
                <p className="text-xs text-text-secondary font-mono mb-2">{shade?.hex}</p>
                <p className="text-xs text-text-secondary">{shade?.use}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Design Tips */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6">
          <h6 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Lightbulb" size={20} className="mr-2 text-primary" />
            Professional Design Tips for {currentColor?.name}
          </h6>
          <div className="grid md:grid-cols-2 gap-4">
            {currentColor?.designTips?.map((tip, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Icon name="Star" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-text-secondary">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPsychologyInsights;