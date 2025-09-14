import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RoomColorGuide = () => {
  const [selectedRoom, setSelectedRoom] = useState('living-room');

  const roomGuides = {
    'living-room': {
      name: 'Living Room',
      icon: 'Sofa',
      description: 'The heart of your home where family gathers and guests are welcomed.',
      psychology: 'Colors should promote conversation, relaxation, and social connection.',
      recommendations: [
        {
          color: 'Warm Neutrals',
          hex: '#F5F0E8',
          effect: 'Creates a welcoming, timeless atmosphere that works with any décor style.',
          bestFor: 'Main walls, creates a perfect backdrop for artwork and furniture'
        },
        {
          color: 'Soft Blues',
          hex: '#E6F3FF',
          effect: 'Promotes calm conversation and reduces stress after long days.',
          bestFor: 'Accent walls, pairs beautifully with warm wood tones'
        },
        {
          color: 'Sage Green',
          hex: '#F0F8E6',
          effect: 'Brings nature indoors, creates balance and harmony.',
          bestFor: 'Feature walls, complements both modern and traditional furniture'
        }
      ],
      tips: [
        'Use lighter shades to make small spaces feel larger',
        'Consider the room\'s natural light when choosing undertones',
        'Create visual interest with an accent wall behind the sofa'
      ],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
    },
    'bedroom': {
      name: 'Bedroom',
      icon: 'Bed',
      description: 'Your personal sanctuary for rest, relaxation, and rejuvenation.',
      psychology: 'Colors should promote restful sleep and create a peaceful retreat.',
      recommendations: [
        {
          color: 'Soft Lavender',
          hex: '#F5F0FF',
          effect: 'Scientifically proven to lower heart rate and promote deeper sleep.',
          bestFor: 'Master bedrooms, creates a spa-like atmosphere'
        },
        {
          color: 'Warm Gray',
          hex: '#F8F6F3',
          effect: 'Sophisticated and calming, works with any bedding colors.',
          bestFor: 'All bedroom sizes, timeless and versatile'
        },
        {
          color: 'Dusty Rose',
          hex: '#F5E6E8',
          effect: 'Gentle and nurturing, promotes feelings of comfort and security.',
          bestFor: 'Romantic bedrooms, pairs well with white trim'
        }
      ],
      tips: [
        'Avoid bright, stimulating colors that can interfere with sleep',
        'Consider blackout paint for better light control',
        'Use cooler tones in rooms with lots of natural light'
      ],
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'
    },
    'kitchen': {
      name: 'Kitchen',
      icon: 'ChefHat',
      description: 'The hub of daily activity where meals are prepared and memories are made.',
      psychology: 'Colors should stimulate appetite while maintaining cleanliness and energy.',
      recommendations: [
        {
          color: 'Warm White',
          hex: '#FFF8F0',
          effect: 'Clean and fresh, makes the space feel larger and more hygienic.',
          bestFor: 'Cabinets and main walls, reflects light beautifully'
        },
        {
          color: 'Soft Yellow',
          hex: '#FFF8E1',
          effect: 'Stimulates appetite and creates a cheerful cooking environment.',
          bestFor: 'Breakfast nooks, south-facing kitchens'
        },
        {
          color: 'Sage Green',
          hex: '#F0F8E6',
          effect: 'Fresh and natural, promotes healthy eating habits.',
          bestFor: 'Accent walls, pairs well with white cabinets'
        }
      ],
      tips: [
        'Consider semi-gloss or satin finishes for easy cleaning',
        'Use lighter colors to reflect light and make the space feel larger',
        'Coordinate with cabinet colors for a cohesive look'
      ],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop'
    },
    'home-office': {
      name: 'Home Office',
      icon: 'Monitor',
      description: 'Your productivity zone where focus and creativity need to flourish.',
      psychology: 'Colors should enhance concentration while reducing eye strain and mental fatigue.',
      recommendations: [
        {
          color: 'Soft Blue',
          hex: '#E6F3FF',
          effect: 'Enhances focus and mental clarity, reduces stress during work.',
          bestFor: 'Main walls, creates a professional atmosphere'
        },
        {
          color: 'Light Green',
          hex: '#F0F8E6',
          effect: 'Reduces eye strain and promotes creative thinking.',
          bestFor: 'Accent walls behind desk, balances screen time'
        },
        {
          color: 'Warm Gray',
          hex: '#F8F6F3',
          effect: 'Sophisticated and neutral, minimizes distractions.',
          bestFor: 'Professional video calls, timeless backdrop'
        }
      ],
      tips: [
        'Avoid overly bright colors that can cause eye fatigue',
        'Consider the direction your screen faces when choosing colors',
        'Use matte finishes to reduce glare from lighting'
      ],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
    },
    'bathroom': {
      name: 'Bathroom',
      icon: 'Bath',
      description: 'Your daily wellness space for morning routines and evening relaxation.',
      psychology: 'Colors should feel clean and refreshing while creating a spa-like atmosphere.',
      recommendations: [
        {
          color: 'Spa Blue',
          hex: '#E6F7FF',
          effect: 'Creates a clean, refreshing atmosphere reminiscent of water and sky.',
          bestFor: 'Main walls, enhances natural and artificial lighting'
        },
        {
          color: 'Soft Mint',
          hex: '#F0FFF4',
          effect: 'Fresh and invigorating, promotes feelings of cleanliness.',
          bestFor: 'Powder rooms, pairs well with white fixtures'
        },
        {
          color: 'Warm Beige',
          hex: '#F5F0E8',
          effect: 'Warm and inviting, creates a luxurious spa-like feeling.',
          bestFor: 'Master bathrooms, complements natural stone'
        }
      ],
      tips: [
        'Use semi-gloss or satin finishes for moisture resistance',
        'Consider how colors look under both natural and artificial light',
        'Light colors help small bathrooms feel more spacious'
      ],
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop'
    }
  };

  const currentRoom = roomGuides?.[selectedRoom];

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Room Selection Tabs */}
      <div className="border-b border-border">
        <div className="flex overflow-x-auto scrollbar-hide">
          {Object.entries(roomGuides)?.map(([key, room]) => (
            <button
              key={key}
              onClick={() => setSelectedRoom(key)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-all duration-300 border-b-2 ${
                selectedRoom === key
                  ? 'text-primary border-primary bg-primary/5' :'text-text-secondary border-transparent hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={room?.icon} size={18} />
              <span>{room?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-8">
        {/* Room Header */}
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          <div className="lg:w-1/2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Icon name={currentRoom?.icon} size={24} color="white" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary">{currentRoom?.name}</h3>
            </div>
            <p className="text-text-secondary mb-4">{currentRoom?.description}</p>
            <div className="bg-accent/10 rounded-xl p-4">
              <h4 className="font-semibold text-text-primary mb-2 flex items-center">
                <Icon name="Brain" size={18} className="mr-2 text-accent" />
                Color Psychology
              </h4>
              <p className="text-text-secondary text-sm">{currentRoom?.psychology}</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="relative overflow-hidden rounded-xl shadow-soft">
              <Image
                src={currentRoom?.image}
                alt={`${currentRoom?.name} color inspiration`}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Color Recommendations */}
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-text-primary mb-6">Recommended Colors</h4>
          <div className="grid md:grid-cols-3 gap-6">
            {currentRoom?.recommendations?.map((rec, index) => (
              <div key={index} className="bg-muted rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-lg shadow-soft border border-border"
                    style={{ backgroundColor: rec?.hex }}
                  ></div>
                  <div>
                    <h5 className="font-semibold text-text-primary">{rec?.color}</h5>
                    <span className="text-xs text-text-secondary font-mono">{rec?.hex}</span>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-3">{rec?.effect}</p>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-xs text-text-secondary">
                    <Icon name="Target" size={14} className="inline mr-1 text-primary" />
                    <strong>Best for:</strong> {rec?.bestFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Tips */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Lightbulb" size={20} className="mr-2 text-primary" />
            Expert Tips for {currentRoom?.name}
          </h4>
          <ul className="space-y-2">
            {currentRoom?.tips?.map((tip, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RoomColorGuide;