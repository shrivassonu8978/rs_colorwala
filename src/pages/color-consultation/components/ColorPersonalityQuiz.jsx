import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ColorPersonalityQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [personalityType, setPersonalityType] = useState(null);

  const questions = [
    {
      id: 1,
      question: "What describes your ideal living space?",
      options: [
        { id: 'a', text: "Calm and serene sanctuary", value: 'tranquil' },
        { id: 'b', text: "Bold and energetic environment", value: 'vibrant' },
        { id: 'c', text: "Warm and cozy atmosphere", value: 'warm' },
        { id: 'd', text: "Clean and minimalist space", value: 'minimal' }
      ]
    },
    {
      id: 2,
      question: "How do you prefer to start your morning?",
      options: [
        { id: 'a', text: "Peaceful meditation or quiet coffee", value: 'tranquil' },
        { id: 'b', text: "Energizing workout or upbeat music", value: 'vibrant' },
        { id: 'c', text: "Cozy breakfast with loved ones", value: 'warm' },
        { id: 'd', text: "Organized routine with clear priorities", value: 'minimal' }
      ]
    },
    {
      id: 3,
      question: "What type of artwork appeals to you most?",
      options: [
        { id: 'a', text: "Nature landscapes and soft abstracts", value: 'tranquil' },
        { id: 'b', text: "Bold contemporary and vibrant pieces", value: 'vibrant' },
        { id: 'c', text: "Traditional portraits and warm scenes", value: 'warm' },
        { id: 'd', text: "Geometric patterns and clean lines", value: 'minimal' }
      ]
    },
    {
      id: 4,
      question: "How do you handle stress?",
      options: [
        { id: 'a', text: "Seek quiet, peaceful environments", value: 'tranquil' },
        { id: 'b', text: "Channel energy into active pursuits", value: 'vibrant' },
        { id: 'c', text: "Surround yourself with comfort", value: 'warm' },
        { id: 'd', text: "Organize and declutter your space", value: 'minimal' }
      ]
    },
    {
      id: 5,
      question: "What\'s your ideal vacation?",
      options: [
        { id: 'a', text: "Spa retreat or mountain cabin", value: 'tranquil' },
        { id: 'b', text: "Adventure travel or city exploration", value: 'vibrant' },
        { id: 'c', text: "Family gathering or cozy bed & breakfast", value: 'warm' },
        { id: 'd', text: "Luxury resort with clean, modern design", value: 'minimal' }
      ]
    }
  ];

  const personalityTypes = {
    tranquil: {
      name: "The Tranquil Soul",
      description: "You find peace in soft, calming colors that create a serene atmosphere.",
      colors: ["Soft Blues", "Sage Greens", "Lavender", "Cream", "Pale Gray"],
      palette: ["#E6F3FF", "#F0F8E6", "#F5F0FF", "#FFF8E1", "#F5F5F5"],
      recommendations: "Consider cool blues for bedrooms, soft greens for living spaces, and neutral creams for a cohesive flow."
    },
    vibrant: {
      name: "The Energetic Spirit",
      description: "You thrive with bold, dynamic colors that energize and inspire action.",
      colors: ["Coral Orange", "Electric Blue", "Emerald Green", "Sunny Yellow", "Deep Purple"],
      palette: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA726", "#9C27B0"],
      recommendations: "Use vibrant colors as accent walls, pair with neutrals for balance, and consider energizing colors in workspaces."
    },
    warm: {
      name: "The Comfort Seeker",
      description: "You're drawn to warm, inviting colors that create a cozy, welcoming atmosphere.",
      colors: ["Terracotta", "Golden Yellow", "Rust Orange", "Warm Beige", "Deep Red"],
      palette: ["#D2691E", "#FFD700", "#CD853F", "#F5DEB3", "#B22222"],
      recommendations: "Embrace earth tones in living areas, warm yellows in kitchens, and rich reds in dining spaces for intimacy."
    },
    minimal: {
      name: "The Clean Modernist",
      description: "You prefer clean, sophisticated colors that create an uncluttered, modern aesthetic.",
      colors: ["Pure White", "Charcoal Gray", "Black", "Cool Gray", "Off-White"],
      palette: ["#FFFFFF", "#36454F", "#000000", "#708090", "#FAF0E6"],
      recommendations: "Use monochromatic schemes, add texture through finishes, and incorporate single bold accent colors sparingly."
    }
  };

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [currentQuestion]: value };
    setAnswers(newAnswers);

    if (currentQuestion < questions?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculatePersonality(newAnswers);
    }
  };

  const calculatePersonality = (allAnswers) => {
    const counts = { tranquil: 0, vibrant: 0, warm: 0, minimal: 0 };
    
    Object.values(allAnswers)?.forEach(answer => {
      counts[answer]++;
    });

    const dominantType = Object.keys(counts)?.reduce((a, b) => 
      counts?.[a] > counts?.[b] ? a : b
    );

    setPersonalityType(dominantType);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setPersonalityType(null);
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (showResults && personalityType) {
    const result = personalityTypes?.[personalityType];
    
    return (
      <div className="bg-white rounded-2xl shadow-soft p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Palette" size={32} color="white" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary mb-2">Your Color Personality</h3>
          <h4 className="text-xl font-semibold text-primary mb-4">{result?.name}</h4>
          <p className="text-text-secondary max-w-md mx-auto">{result?.description}</p>
        </div>
        <div className="mb-8">
          <h5 className="text-lg font-semibold text-text-primary mb-4">Your Perfect Color Palette</h5>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {result?.palette?.map((color, index) => (
              <div key={index} className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg shadow-soft border border-border mb-2"
                  style={{ backgroundColor: color }}
                ></div>
                <span className="text-xs text-text-secondary">{result?.colors?.[index]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-muted rounded-xl p-6 mb-8">
          <h5 className="text-lg font-semibold text-text-primary mb-3">
            <Icon name="Lightbulb" size={20} className="inline mr-2 text-accent" />
            Expert Recommendations
          </h5>
          <p className="text-text-secondary">{result?.recommendations}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            onClick={resetQuiz}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Retake Quiz
          </Button>
          <Button
            variant="default"
            iconName="Calendar"
            iconPosition="left"
          >
            Book Color Consultation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-text-primary">Color Personality Quiz</h3>
          <span className="text-sm text-text-secondary">
            {currentQuestion + 1} of {questions?.length}
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2 mb-6">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / questions?.length) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="mb-8">
        <h4 className="text-xl font-semibold text-text-primary mb-6">
          {questions?.[currentQuestion]?.question}
        </h4>
        
        <div className="space-y-3">
          {questions?.[currentQuestion]?.options?.map((option) => (
            <button
              key={option?.id}
              onClick={() => handleAnswer(option?.value)}
              className="w-full p-4 text-left bg-muted hover:bg-primary/10 rounded-xl transition-all duration-300 hover:shadow-soft border border-transparent hover:border-primary/20"
            >
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full border-2 border-text-secondary mr-4 flex items-center justify-center">
                  <span className="text-sm font-medium">{option?.id?.toUpperCase()}</span>
                </div>
                <span className="text-text-primary font-medium">{option?.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={goToPrevious}
          disabled={currentQuestion === 0}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>
        
        <div className="text-sm text-text-secondary flex items-center">
          <Icon name="Info" size={16} className="mr-2" />
          Answer honestly for best results
        </div>
      </div>
    </div>
  );
};

export default ColorPersonalityQuiz;