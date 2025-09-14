import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LightingSimulator = () => {
  const [selectedColor, setSelectedColor] = useState('#E6F3FF');
  const [selectedLighting, setSelectedLighting] = useState('natural');

  const colorOptions = [
    { name: 'Soft Blue', hex: '#E6F3FF', category: 'Cool' },
    { name: 'Sage Green', hex: '#F0F8E6', category: 'Cool' },
    { name: 'Warm White', hex: '#FFF8F0', category: 'Neutral' },
    { name: 'Lavender', hex: '#F5F0FF', category: 'Cool' },
    { name: 'Dusty Rose', hex: '#F5E6E8', category: 'Warm' },
    { name: 'Soft Yellow', hex: '#FFF8E1', category: 'Warm' },
    { name: 'Light Gray', hex: '#F8F6F3', category: 'Neutral' },
    { name: 'Peach', hex: '#FFE6E1', category: 'Warm' }
  ];

  const lightingConditions = [
    {
      id: 'natural',
      name: 'Natural Daylight',
      icon: 'Sun',
      description: 'Bright, balanced light (5000K-6500K)',
      effect: 'Shows true colors, enhances cool tones',
      filter: 'brightness(1.1) contrast(1.05)'
    },
    {
      id: 'warm-led',
      name: 'Warm LED',
      icon: 'Lightbulb',
      description: 'Soft, warm artificial light (2700K-3000K)',
      effect: 'Enhances warm tones, softens cool colors',
      filter: 'sepia(0.1) brightness(0.95) contrast(0.98)'
    },
    {
      id: 'cool-led',
      name: 'Cool LED',
      icon: 'Zap',
      description: 'Bright, cool artificial light (4000K-5000K)',
      effect: 'Enhances cool tones, can wash out warm colors',
      filter: 'hue-rotate(10deg) brightness(1.05) contrast(1.02)'
    },
    {
      id: 'incandescent',
      name: 'Incandescent',
      icon: 'Flame',
      description: 'Traditional warm bulbs (2200K-2700K)',
      effect: 'Very warm, yellows all colors slightly',
      filter: 'sepia(0.2) brightness(0.9) saturate(1.1)'
    },
    {
      id: 'fluorescent',
      name: 'Fluorescent',
      icon: 'Minus',
      description: 'Office-style lighting (3500K-4100K)',
      effect: 'Can create green cast, flattens colors',
      filter: 'hue-rotate(5deg) brightness(0.95) saturate(0.9)'
    },
    {
      id: 'evening',
      name: 'Evening/Dim',
      icon: 'Moon',
      description: 'Low light conditions',
      effect: 'Colors appear muted and darker',
      filter: 'brightness(0.7) contrast(0.8) saturate(0.8)'
    }
  ];

  const getCurrentLighting = () => {
    return lightingConditions?.find(light => light?.id === selectedLighting);
  };

  const getColorWithLighting = (baseColor) => {
    // This is a simplified simulation - in reality, lighting effects are more complex
    const lighting = getCurrentLighting();
    return {
      backgroundColor: baseColor,
      filter: lighting?.filter
    };
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Eye" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Lighting Simulator</h3>
        <p className="text-text-secondary max-w-2xl mx-auto">
          See how your chosen colors will look under different lighting conditions. 
          Lighting dramatically affects how colors appear in your space.
        </p>
      </div>
      {/* Color Selection */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-text-primary mb-4">Choose a Color</h4>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {colorOptions?.map((color) => (
            <button
              key={color?.hex}
              onClick={() => setSelectedColor(color?.hex)}
              className={`group relative aspect-square rounded-xl transition-all duration-300 ${
                selectedColor === color?.hex
                  ? 'ring-4 ring-primary ring-offset-2 scale-105' :'hover:scale-105 hover:shadow-soft'
              }`}
              style={{ backgroundColor: color?.hex }}
            >
              {selectedColor === color?.hex && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon name="Check" size={20} color="rgba(37, 99, 235, 0.8)" />
                </div>
              )}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {color?.name}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Lighting Conditions */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-text-primary mb-4">Lighting Conditions</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {lightingConditions?.map((lighting) => (
            <button
              key={lighting?.id}
              onClick={() => setSelectedLighting(lighting?.id)}
              className={`p-4 rounded-xl text-center transition-all duration-300 ${
                selectedLighting === lighting?.id
                  ? 'bg-primary text-white shadow-soft'
                  : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-text-primary'
              }`}
            >
              <Icon 
                name={lighting?.icon} 
                size={24} 
                className={`mx-auto mb-2 ${
                  selectedLighting === lighting?.id ? 'text-white' : 'text-primary'
                }`} 
              />
              <div className="text-sm font-medium">{lighting?.name}</div>
            </button>
          ))}
        </div>
      </div>
      {/* Simulation Display */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Color Preview */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">Color Preview</h4>
          <div className="relative">
            <div 
              className="w-full h-64 rounded-xl shadow-soft border border-border transition-all duration-500"
              style={getColorWithLighting(selectedColor)}
            >
              <div className="absolute inset-4 bg-white/10 rounded-lg backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Icon name="Home" size={24} color="rgba(255,255,255,0.8)" />
                  </div>
                  <p className="text-white/80 text-sm font-medium">Your Room</p>
                </div>
              </div>
            </div>
            
            {/* Color Info */}
            <div className="mt-4 p-4 bg-muted rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary">
                    {colorOptions?.find(c => c?.hex === selectedColor)?.name}
                  </p>
                  <p className="text-sm text-text-secondary font-mono">{selectedColor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary">Category</p>
                  <p className="font-medium text-text-primary">
                    {colorOptions?.find(c => c?.hex === selectedColor)?.category}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lighting Info */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">Lighting Analysis</h4>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Icon name={getCurrentLighting()?.icon} size={24} color="white" />
              </div>
              <div>
                <h5 className="font-semibold text-text-primary">{getCurrentLighting()?.name}</h5>
                <p className="text-sm text-text-secondary">{getCurrentLighting()?.description}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h6 className="font-medium text-text-primary mb-2">Lighting Effect</h6>
                <p className="text-sm text-text-secondary">{getCurrentLighting()?.effect}</p>
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <h6 className="font-medium text-text-primary mb-2 flex items-center">
                  <Icon name="AlertCircle" size={16} className="mr-2 text-accent" />
                  Professional Tip
                </h6>
                <p className="text-sm text-text-secondary">
                  {selectedLighting === 'natural' && "Natural light shows the truest colors. Test paint samples in the actual room at different times of day."}
                  {selectedLighting === 'warm-led' && "Warm LED lighting makes spaces feel cozy but can make cool colors appear muddy. Consider this for bedrooms and living areas."}
                  {selectedLighting === 'cool-led' && "Cool LED lighting is great for task areas like kitchens and offices, but can make warm colors look washed out."}
                  {selectedLighting === 'incandescent' && "Traditional bulbs add a yellow cast to all colors. Warm colors will appear more vibrant, cool colors may look dull."}
                  {selectedLighting === 'fluorescent' && "Fluorescent lighting can create an unflattering green cast. Consider upgrading to LED for better color rendering."}
                  {selectedLighting === 'evening' && "Colors appear much different in low light. Consider how your space will look during evening hours when choosing colors."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
        >
          Save Color Combination
        </Button>
        <Button
          variant="default"
          iconName="Calendar"
          iconPosition="left"
        >
          Schedule Lighting Assessment
        </Button>
      </div>
    </div>
  );
};

export default LightingSimulator;