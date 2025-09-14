import React, { useState, useEffect } from 'react';
import { Home, Bed, ChefHat, Droplets, Palette, Sun, Moon, Star, Flame, Layers, Eye, Download, Share, Calendar, Grid, Camera, RotateCcw, Maximize, Settings, Lightbulb, Sofa, Armchair } from 'lucide-react';

const HomeColorDesign = () => {
  const [wallColor, setWallColor] = useState('#F5F5F0');
  const [floorColor, setFloorColor] = useState('#8B4513');
  const [furnitureColor, setFurnitureColor] = useState('#654321');
  const [accentColor, setAccentColor] = useState('#E74C3C');
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [lighting, setLighting] = useState('day');
  const [wallTexture, setWallTexture] = useState('smooth');
  const [furnitureStyle, setFurnitureStyle] = useState('modern');
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewAngle, setViewAngle] = useState('perspective');
  const [showDetails, setShowDetails] = useState(true);

  const rooms = [
    { id: 'living', name: 'Living Room', icon: Home, dimensions: '12x10 ft', furniture: ['sofa', 'table', 'chair', 'lamp', 'bookshelf', 'plant', 'tv'] },
    { id: 'bedroom', name: 'Bedroom', icon: Bed, dimensions: '10x12 ft', furniture: ['bed', 'nightstand', 'dresser', 'lamp', 'chair', 'plant'] },
    { id: 'kitchen', name: 'Kitchen', icon: ChefHat, dimensions: '8x10 ft', furniture: ['cabinet', 'island', 'stool', 'appliance'] },
    { id: 'bathroom', name: 'Bathroom', icon: Droplets, dimensions: '6x8 ft', furniture: ['vanity', 'mirror', 'storage'] }
  ];

  const colorPresets = [
    { name: 'Scandinavian', colors: ['#FFFFFF', '#F5F5F5', '#E8E8E8', '#2C3E50'], mood: 'Minimalist', popular: true },
    { name: 'Warm Earth', colors: ['#F4E4C1', '#D2B48C', '#8B4513', '#CD853F'], mood: 'Cozy' },
    { name: 'Ocean Breeze', colors: ['#E6F3FF', '#B3D9FF', '#4A90E2', '#2C5282'], mood: 'Refreshing' },
    { name: 'Modern Gray', colors: ['#F8F9FA', '#E9ECEF', '#6C757D', '#495057'], mood: 'Contemporary', popular: true },
    { name: 'Botanical', colors: ['#F0FFF0', '#E8F5E8', '#4CAF50', '#2E7D32'], mood: 'Natural' },
    { name: 'Luxury Gold', colors: ['#FFF8E1', '#F9F9F9', '#FFD700', '#B8860B'], mood: 'Elegant' }
  ];

  const lightingOptions = [
    { id: 'day', name: 'Natural Light', icon: Sun, intensity: 100, color: '#FFFFFF', temp: '5600K' },
    { id: 'evening', name: 'Sunset', icon: Moon, intensity: 70, color: '#FFE4B5', temp: '3000K' },
    { id: 'night', name: 'Night Mode', icon: Star, intensity: 40, color: '#F0E68C', temp: '2700K' },
    { id: 'warm', name: 'Warm Glow', icon: Flame, intensity: 80, color: '#FFF8DC', temp: '2400K' }
  ];

  const wallTextures = [
    { id: 'smooth', name: 'Smooth', pattern: 'none', finish: 'Matte' },
    { id: 'textured', name: 'Textured', pattern: 'bump', finish: 'Textured' },
    { id: 'brick', name: 'Exposed Brick', pattern: 'brick', finish: 'Raw' },
    { id: 'wood', name: 'Wood Panel', pattern: 'wood', finish: 'Natural' }
  ];

  const furnitureStyles = [
    { id: 'modern', name: 'Modern', style: 'sleek', description: 'Clean lines, minimalist' },
    { id: 'classic', name: 'Classic', style: 'traditional', description: 'Timeless elegance' },
    { id: 'scandinavian', name: 'Scandinavian', style: 'nordic', description: 'Light woods, cozy' },
    { id: 'industrial', name: 'Industrial', style: 'raw', description: 'Metal and wood' }
  ];

  const viewAngles = [
    { id: 'perspective', name: '3D View', icon: Camera },
    { id: 'front', name: 'Front View', icon: Maximize },
    { id: 'top', name: 'Floor Plan', icon: Grid }
  ];

  // Animation effect for color changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 800);
    return () => clearTimeout(timer);
  }, [wallColor, furnitureColor, accentColor, lighting]);

  const getLightingStyle = () => {
    const option = lightingOptions.find(l => l.id === lighting);
    if (!option) return {};
    
    return {
      filter: `brightness(${option.intensity}%) sepia(${option.id === 'warm' ? '20' : '0'}%)`,
      background: `radial-gradient(ellipse at center top, ${option.color}20 0%, transparent 70%)`
    };
  };

  const getWallStyle = () => {
    const texture = wallTextures.find(t => t.id === wallTexture);
    let style = { 
      backgroundColor: wallColor,
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
    };
    
    switch (texture?.pattern) {
      case 'bump':
        style.backgroundImage = `
          radial-gradient(circle at 25% 25%, rgba(0,0,0,0.1) 1px, transparent 1px),
          radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)
        `;
        style.backgroundSize = '30px 30px, 30px 30px';
        break;
      case 'brick':
        style.backgroundImage = `
          linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px),
          linear-gradient(0deg, rgba(0,0,0,0.1) 1px, transparent 1px)
        `;
        style.backgroundSize = '60px 30px';
        break;
      case 'wood':
        style.backgroundImage = `
          linear-gradient(90deg, rgba(139,69,19,0.1) 2px, transparent 2px),
          linear-gradient(0deg, rgba(160,82,45,0.05) 1px, transparent 1px)
        `;
        style.backgroundSize = '100px 20px';
        break;
    }
    
    return style;
  };

  const adjustColor = (color, amount) => {
    const num = parseInt(color.replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
  };

  const getRoomFurniture = () => {
    const room = rooms.find(r => r.id === selectedRoom);
    const furnitureLayouts = {
      living: [
        { id: 'sofa', name: 'Sectional Sofa', x: 200, y: 350, width: 200, height: 80, depth: 40, color: furnitureColor, shadow: true },
        { id: 'table', name: 'Coffee Table', x: 220, y: 280, width: 120, height: 60, depth: 20, color: adjustColor(furnitureColor, 20), shadow: true },
        { id: 'chair', name: 'Accent Chair', x: 450, y: 320, width: 80, height: 80, depth: 35, color: accentColor, shadow: true },
        { id: 'tv', name: 'TV Unit', x: 50, y: 200, width: 180, height: 100, depth: 15, color: '#2C3E50', shadow: true },
        { id: 'plant', name: 'Floor Plant', x: 500, y: 250, width: 30, height: 40, depth: 30, color: '#4CAF50', shadow: false },
        { id: 'lamp', name: 'Floor Lamp', x: 480, y: 240, width: 20, height: 80, depth: 20, color: accentColor, shadow: false }
      ],
      bedroom: [
        { id: 'bed', name: 'Queen Bed', x: 300, y: 300, width: 160, height: 200, depth: 50, color: furnitureColor, shadow: true },
        { id: 'nightstand', name: 'Nightstand', x: 250, y: 320, width: 40, height: 50, depth: 25, color: furnitureColor, shadow: true },
        { id: 'dresser', name: 'Dresser', x: 100, y: 200, width: 120, height: 60, depth: 30, color: furnitureColor, shadow: true },
        { id: 'chair', name: 'Reading Chair', x: 450, y: 250, width: 70, height: 70, depth: 30, color: accentColor, shadow: true }
      ],
      kitchen: [
        { id: 'island', name: 'Kitchen Island', x: 250, y: 300, width: 140, height: 80, depth: 35, color: furnitureColor, shadow: true },
        { id: 'cabinet', name: 'Upper Cabinets', x: 80, y: 150, width: 200, height: 80, depth: 20, color: adjustColor(furnitureColor, -10), shadow: true },
        { id: 'stool', name: 'Bar Stool', x: 200, y: 250, width: 40, height: 60, depth: 25, color: accentColor, shadow: true }
      ]
    };
    
    return furnitureLayouts[selectedRoom] || furnitureLayouts.living;
  };

  const renderAdvanced3DPreview = () => (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-gray-100 via-gray-50 to-white rounded-xl overflow-hidden shadow-lg border border-gray-200">
      {/* Lighting Overlay */}
      <div 
        className="absolute inset-0 transition-all duration-800 ease-in-out pointer-events-none"
        style={getLightingStyle()}
      />
      
      {/* Main 3D Room Container */}
      <div className={`absolute inset-0 transition-all duration-800 ${isAnimating ? 'scale-105' : 'scale-100'}`}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Room Structure with Advanced Perspective */}
          <defs>
            <linearGradient id="floorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={adjustColor(floorColor, 30)} />
              <stop offset="50%" stopColor={floorColor} />
              <stop offset="100%" stopColor={adjustColor(floorColor, -30)} />
            </linearGradient>
            <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={adjustColor(wallColor, 20)} />
              <stop offset="100%" stopColor={adjustColor(wallColor, -10)} />
            </linearGradient>
            <filter id="shadow">
              <feDropShadow dx="3" dy="6" stdDeviation="4" floodOpacity="0.3"/>
            </filter>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Enhanced Floor with Realistic Perspective */}
          <polygon 
            points="50,450 550,450 500,550 100,550" 
            fill="url(#floorGrad)" 
            opacity="0.9"
            filter="url(#shadow)"
          />
          
          {/* Floor Pattern */}
          {wallTexture === 'wood' && (
            <g opacity="0.3">
              {Array.from({length: 10}).map((_, i) => (
                <line 
                  key={i}
                  x1={100 + i * 40} y1="450" 
                  x2={50 + i * 40} y2="550" 
                  stroke={adjustColor(floorColor, -40)} 
                  strokeWidth="1"
                />
              ))}
            </g>
          )}
          
          {/* Back Wall with Gradient */}
          <polygon 
            points="50,50 550,50 550,450 50,450" 
            fill="url(#wallGrad)"
            style={getWallStyle()}
          />
          
          {/* Left Wall with Perspective */}
          <polygon 
            points="50,50 50,450 100,550 100,150" 
            fill={adjustColor(wallColor, -25)}
            opacity="0.9"
          />
          
          {/* Right Wall with Perspective */}
          <polygon 
            points="550,50 550,450 500,550 500,150" 
            fill={adjustColor(wallColor, -15)}
            opacity="0.95"
          />
          
          {/* Ceiling */}
          <polygon 
            points="50,50 550,50 500,150 100,150" 
            fill={adjustColor(wallColor, 40)}
            opacity="0.8"
          />
          
          {/* Windows with Realistic Glass Effect */}
          <g>
            <rect x="150" y="100" width="120" height="80" fill="#E6F3FF" opacity="0.7" rx="5" filter="url(#shadow)" />
            <rect x="150" y="100" width="120" height="80" fill="none" stroke="#2C3E50" strokeWidth="3" rx="5" />
            <line x1="150" y1="140" x2="270" y2="140" stroke="#2C3E50" strokeWidth="2" />
            <line x1="210" y1="100" x2="210" y2="180" stroke="#2C3E50" strokeWidth="2" />
            
            <rect x="380" y="100" width="120" height="80" fill="#E6F3FF" opacity="0.7" rx="5" filter="url(#shadow)" />
            <rect x="380" y="100" width="120" height="80" fill="none" stroke="#2C3E50" strokeWidth="3" rx="5" />
            <line x1="380" y1="140" x2="500" y2="140" stroke="#2C3E50" strokeWidth="2" />
            <line x1="440" y1="100" x2="440" y2="180" stroke="#2C3E50" strokeWidth="2" />
          </g>
          
          {/* Enhanced Furniture Rendering */}
          {getRoomFurniture().map((item, index) => (
            <g key={item.id} className="transition-all duration-500">
              {/* Furniture Shadow */}
              {item.shadow && (
                <ellipse 
                  cx={item.x + item.width/2} 
                  cy={item.y + item.height + 10} 
                  rx={item.width/2 + 8} 
                  ry="12" 
                  fill="rgba(0,0,0,0.15)" 
                  className="animate-pulse"
                />
              )}
              
              {/* Main Furniture Body */}
              <rect 
                x={item.x} 
                y={item.y} 
                width={item.width} 
                height={item.height} 
                fill={item.color} 
                stroke={adjustColor(item.color, -30)} 
                strokeWidth="1.5" 
                rx="6"
                filter="url(#shadow)"
                className="hover:brightness-110 transition-all duration-300"
              />
              
              {/* 3D Top Face */}
              <polygon 
                points={`${item.x},${item.y} ${item.x + item.width},${item.y} ${item.x + item.width - item.depth/2},${item.y - item.depth/2} ${item.x - item.depth/2},${item.y - item.depth/2}`}
                fill={adjustColor(item.color, 30)}
                stroke={adjustColor(item.color, -20)}
                strokeWidth="1"
              />
              
              {/* 3D Side Face */}
              <polygon 
                points={`${item.x + item.width},${item.y} ${item.x + item.width},${item.y + item.height} ${item.x + item.width - item.depth/2},${item.y + item.height - item.depth/2} ${item.x + item.width - item.depth/2},${item.y - item.depth/2}`}
                fill={adjustColor(item.color, -15)}
                stroke={adjustColor(item.color, -25)}
                strokeWidth="1"
              />
              
              {/* Special Details for Specific Items */}
              {item.id === 'sofa' && (
                <>
                  <rect x={item.x + 10} y={item.y + 10} width={item.width - 20} height="30" fill={adjustColor(item.color, -20)} rx="3" />
                  <rect x={item.x + 10} y={item.y + 45} width="30" height="25" fill={adjustColor(item.color, 10)} rx="3" />
                  <rect x={item.x + item.width - 40} y={item.y + 45} width="30" height="25" fill={adjustColor(item.color, 10)} rx="3" />
                </>
              )}
              
              {item.id === 'plant' && (
                <>
                  <ellipse cx={item.x + item.width/2} cy={item.y + 5} rx="8" ry="12" fill="#2E7D32" />
                  <ellipse cx={item.x + item.width/2} cy={item.y + 8} rx="6" ry="10" fill="#4CAF50" />
                  <rect x={item.x + item.width/2 - 5} y={item.y + item.height - 15} width="10" height="15" fill="#8D6E63" rx="2" />
                </>
              )}
              
              {item.id === 'lamp' && (
                <>
                  <rect x={item.x + item.width/2 - 2} y={item.y} width="4" height={item.height - 20} fill="#2C3E50" />
                  <ellipse cx={item.x + item.width/2} cy={item.y + 15} rx="15" ry="8" fill={accentColor} opacity="0.8" filter="url(#glow)" />
                </>
              )}
            </g>
          ))}
          
          {/* Decorative Elements */}
          <g opacity="0.8">
            {/* Wall Art */}
            <rect x="200" y="120" width="100" height="70" fill={accentColor} stroke="#2C3E50" strokeWidth="2" rx="5" filter="url(#shadow)" />
            <rect x="210" y="130" width="80" height="50" fill={adjustColor(accentColor, 40)} rx="3" />
            
            {/* Ceiling Light Fixture */}
            <circle cx="300" cy="80" r="20" fill="#FFD700" opacity="0.9" filter="url(#glow)" />
            <polygon points="285,80 315,80 310,60 290,60" fill="#FFA500" />
            
            {/* Accent Decorations */}
            <circle cx="120" cy="200" r="8" fill={accentColor} opacity="0.6" />
            <circle cx="480" cy="180" r="6" fill={adjustColor(accentColor, 30)} opacity="0.7" />
          </g>
        </svg>
      </div>
      
      {/* Interactive Overlays */}
      {showDetails && (
        <>
           {/* Room Info Panel */}
           <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-md border border-white/20">
             <div className="flex items-center space-x-2">
               {React.createElement(rooms.find(r => r.id === selectedRoom)?.icon || Home, { size: 16, className: "text-blue-600" })}
               <div>
                 <p className="font-semibold text-gray-800 text-sm">{rooms.find(r => r.id === selectedRoom)?.name}</p>
                 <p className="text-xs text-gray-600">{rooms.find(r => r.id === selectedRoom)?.dimensions}</p>
               </div>
             </div>
           </div>
           
           {/* Lighting Info */}
           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-md border border-white/20">
             <div className="flex items-center space-x-2">
               {React.createElement(lightingOptions.find(l => l.id === lighting)?.icon || Sun, { size: 16, className: "text-yellow-600" })}
               <div>
                 <p className="font-semibold text-gray-800 text-sm">{lightingOptions.find(l => l.id === lighting)?.name}</p>
                 <p className="text-xs text-gray-600">{lightingOptions.find(l => l.id === lighting)?.temp}</p>
               </div>
             </div>
           </div>
           
           {/* Color Palette Panel */}
           <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-md border border-white/20">
             <h4 className="font-semibold text-gray-800 mb-2 flex items-center text-sm">
               <Palette className="w-3 h-3 mr-1" />
               Colors
             </h4>
             <div className="space-y-1">
               <div className="flex items-center space-x-2">
                 <div className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: wallColor }} />
                 <span className="text-xs font-medium text-gray-700">Wall: {wallColor}</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: furnitureColor }} />
                 <span className="text-xs font-medium text-gray-700">Furniture: {furnitureColor}</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: accentColor }} />
                 <span className="text-xs font-medium text-gray-700">Accent: {accentColor}</span>
               </div>
             </div>
           </div>
           
           {/* Material Info */}
           <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-md border border-white/20">
             <h4 className="font-semibold text-gray-800 mb-2 flex items-center text-sm">
               <Layers className="w-3 h-3 mr-1" />
               Materials
             </h4>
             <div className="space-y-1 text-xs">
               <div className="flex justify-between">
                 <span className="text-gray-600">Wall:</span>
                 <span className="font-medium text-gray-800">{wallTextures.find(t => t.id === wallTexture)?.finish}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-600">Style:</span>
                 <span className="font-medium text-gray-800">{furnitureStyles.find(s => s.id === furnitureStyle)?.name}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-600">Lighting:</span>
                 <span className="font-medium text-gray-800">{lightingOptions.find(l => l.id === lighting)?.intensity}%</span>
               </div>
             </div>
           </div>
        </>
      )}
      
      {/* View Controls */}
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/95 backdrop-blur-md rounded-lg shadow-md border border-white/20 p-1">
        {viewAngles.map((angle) => (
          <button
            key={angle.id}
            onClick={() => setViewAngle(angle.id)}
            className={`block w-full p-2 rounded-lg mb-1 last:mb-0 transition-all duration-200 ${
              viewAngle === angle.id 
                ? 'bg-blue-500 text-white shadow-sm' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            title={angle.name}
          >
            {React.createElement(angle.icon, { size: 16 })}
          </button>
        ))}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="block w-full p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-200"
          title="Toggle Details"
        >
          <Settings size={16} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="grid xl:grid-cols-4 gap-6">
        {/* Enhanced Controls Panel */}
        <div className="xl:col-span-1 space-y-4">
          {/* Room Selection */}
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Home className="w-4 h-4 mr-2 text-blue-600" />
              Room Selection
            </h3>
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room.id)}
                  className={`w-full flex items-center space-x-2 p-3 rounded-lg text-left font-medium transition-all duration-300 ${
                    selectedRoom === room.id
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-50 hover:shadow-sm'
                  }`}
                >
                  {React.createElement(room.icon, { size: 16 })}
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{room.name}</div>
                    <div className="text-xs opacity-75">{room.dimensions}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Color Controls */}
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Palette className="w-4 h-4 mr-2 text-purple-600" />
              Color Studio
            </h3>
            <div className="space-y-4">
              {[
                { key: 'wall', label: 'Wall Color', value: wallColor, setter: setWallColor, icon: '🏠' },
                { key: 'floor', label: 'Floor Color', value: floorColor, setter: setFloorColor, icon: '🏠' },
                { key: 'furniture', label: 'Furniture', value: furnitureColor, setter: setFurnitureColor, icon: '🪑' },
                { key: 'accent', label: 'Accent', value: accentColor, setter: setAccentColor, icon: '✨' }
              ].map((color) => (
                <div key={color.key}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {color.icon} {color.label}
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={color.value}
                      onChange={(e) => color.setter(e.target.value)}
                      className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <input
                      type="text"
                      value={color.value}
                      onChange={(e) => color.setter(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={color.value}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Lighting Controls */}
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />
              Lighting Studio
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {lightingOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setLighting(option.id)}
                  className={`flex flex-col items-center space-y-1 p-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                    lighting === option.id
                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-50 hover:shadow-sm'
                  }`}
                >
                  {React.createElement(option.icon, { size: 16 })}
                  <span className="font-semibold text-xs">{option.name}</span>
                  <span className="text-xs opacity-75">{option.temp}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Wall Materials */}
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Layers className="w-4 h-4 mr-2 text-green-600" />
              Wall Materials
            </h3>
            <div className="space-y-1">
              {wallTextures.map((texture) => (
                <button
                  key={texture.id}
                  onClick={() => setWallTexture(texture.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    wallTexture === texture.id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-50 hover:shadow-sm'
                  }`}
                >
                  <span className="text-sm">{texture.name}</span>
                  <span className="text-xs opacity-75">{texture.finish}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Color Presets */}
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Eye className="w-4 h-4 mr-2 text-indigo-600" />
              Design Presets
            </h3>
            <div className="space-y-2">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setWallColor(preset.colors[0]);
                    setFloorColor(preset.colors[1]);
                    setFurnitureColor(preset.colors[2]);
                    setAccentColor(preset.colors[3]);
                  }}
                  className="w-full p-3 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all duration-300 text-left group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-gray-800 group-hover:text-indigo-600">{preset.name}</span>
                    {preset.popular && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Popular</span>
                    )}
                  </div>
                  <div className="flex space-x-1 mb-1">
                    {preset.colors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-6 h-6 rounded-md border border-gray-200 shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 font-medium">{preset.mood}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced 3D Preview */}
        <div className="xl:col-span-3">
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <Camera className="w-5 h-5 mr-2 text-blue-600" />
                Advanced 3D Preview
              </h3>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-sm">Live Preview</span>
                </div>
                <button
                  onClick={() => setIsAnimating(true)}
                  className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="text-sm font-medium">Refresh</span>
                </button>
              </div>
            </div>

            {renderAdvanced3DPreview()}
            
            {/* Room Statistics */}
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-1 flex items-center text-sm">
                  <Grid className="w-3 h-3 mr-1" />
                  Furniture Items
                </h4>
                <p className="text-xl font-bold text-blue-600">{getRoomFurniture().length}</p>
                <p className="text-xs text-blue-600">Pieces</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-1 flex items-center text-sm">
                  <Palette className="w-3 h-3 mr-1" />
                  Color Harmony
                </h4>
                <p className="text-xl font-bold text-green-600">94%</p>
                <p className="text-xs text-green-600">Match Score</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-1 flex items-center text-sm">
                  <Sun className="w-3 h-3 mr-1" />
                  Lighting Quality
                </h4>
                <p className="text-xl font-bold text-purple-600">{lightingOptions.find(l => l.id === lighting)?.intensity}%</p>
                <p className="text-xs text-purple-600">Brightness</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Action Buttons */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
          <Download className="w-4 h-4" />
          <span className="text-sm">Save Design</span>
        </button>
        <button className="flex items-center space-x-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl shadow-lg hover:shadow-xl border border-gray-200 hover:border-gray-300 transform hover:scale-105 transition-all duration-300">
          <Share className="w-4 h-4" />
          <span className="text-sm">Share Design</span>
        </button>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">Book Consultation</span>
        </button>
      </div>
    </div>
  );
};

export default HomeColorDesign;