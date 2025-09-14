import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TransformationGallery = ({ transformations }) => {
  const [selectedTransformation, setSelectedTransformation] = useState(0);
  const [viewMode, setViewMode] = useState('before'); // 'before', 'after', 'split'

  const currentTransformation = transformations?.[selectedTransformation];

  return (
    <div className="bg-card rounded-xl shadow-soft overflow-hidden">
      {/* Gallery Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-text-primary">Transformation Gallery</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'before' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('before')}
            >
              Before
            </Button>
            <Button
              variant={viewMode === 'after' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('after')}
            >
              After
            </Button>
            <Button
              variant={viewMode === 'split' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('split')}
            >
              Split View
            </Button>
          </div>
        </div>

        {/* Transformation Selector */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {transformations?.map((transformation, index) => (
            <button
              key={transformation?.id}
              onClick={() => setSelectedTransformation(index)}
              className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                selectedTransformation === index
                  ? 'bg-primary text-white' :'bg-muted text-text-secondary hover:bg-muted/80'
              }`}
            >
              {transformation?.room}
            </button>
          ))}
        </div>
      </div>
      {/* Main Gallery Display */}
      <div className="relative">
        {viewMode === 'split' ? (
          <div className="grid grid-cols-2 h-96">
            <div className="relative overflow-hidden">
              <Image
                src={currentTransformation?.beforeImage}
                alt={`${currentTransformation?.room} before`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium">
                Before
              </div>
            </div>
            <div className="relative overflow-hidden border-l border-border">
              <Image
                src={currentTransformation?.afterImage}
                alt={`${currentTransformation?.room} after`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                After
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-96 overflow-hidden">
            <Image
              src={viewMode === 'before' ? currentTransformation?.beforeImage : currentTransformation?.afterImage}
              alt={`${currentTransformation?.room} ${viewMode}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
              {viewMode}
            </div>
          </div>
        )}

        {/* Navigation Arrows */}
        <button
          onClick={() => setSelectedTransformation(prev => prev > 0 ? prev - 1 : transformations?.length - 1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-soft flex items-center justify-center transition-all duration-300"
        >
          <Icon name="ChevronLeft" size={20} className="text-text-primary" />
        </button>
        <button
          onClick={() => setSelectedTransformation(prev => prev < transformations?.length - 1 ? prev + 1 : 0)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-soft flex items-center justify-center transition-all duration-300"
        >
          <Icon name="ChevronRight" size={20} className="text-text-primary" />
        </button>
      </div>
      {/* Transformation Details */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <Icon name="Palette" size={24} className="text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-text-primary">Colors Used</p>
            <p className="text-xs text-text-secondary">{currentTransformation?.colorsUsed}</p>
          </div>
          <div className="text-center">
            <Icon name="Clock" size={24} className="text-accent mx-auto mb-2" />
            <p className="text-sm font-medium text-text-primary">Duration</p>
            <p className="text-xs text-text-secondary">{currentTransformation?.duration}</p>
          </div>
          <div className="text-center">
            <Icon name="DollarSign" size={24} className="text-warning mx-auto mb-2" />
            <p className="text-sm font-medium text-text-primary">Investment</p>
            <p className="text-xs text-text-secondary">{currentTransformation?.cost}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransformationGallery;