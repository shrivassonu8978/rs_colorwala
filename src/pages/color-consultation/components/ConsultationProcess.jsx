import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConsultationProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      id: 1,
      title: "Lifestyle Assessment",
      duration: "15-20 minutes",
      icon: "Users",
      description: "We start by understanding your lifestyle, preferences, and how you use each space.",
      details: [
        "Family composition and daily routines",
        "Color preferences and dislikes",
        "Existing furniture and décor",
        "Lifestyle goals and aspirations",
        "Budget and timeline considerations"
      ],
      outcome: "A comprehensive understanding of your unique needs and style preferences.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Lighting Evaluation",
      duration: "20-25 minutes",
      icon: "Sun",
      description: "We analyze how natural and artificial light affects color appearance in your space.",
      details: [
        "Natural light direction and intensity",
        "Existing lighting fixtures and placement",
        "Room usage throughout the day",
        "Seasonal light variations",
        "Shadow patterns and reflective surfaces"
      ],
      outcome: "Precise understanding of how colors will actually look in your specific lighting conditions.",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Space Analysis",
      duration: "25-30 minutes",
      icon: "Home",
      description: "We examine your space's architecture, flow, and existing elements to create harmony.",
      details: [
        "Room dimensions and ceiling height",
        "Architectural features and trim",
        "Flooring and fixed elements",
        "Traffic flow between spaces",
        "Views and focal points"
      ],
      outcome: "A complete picture of how colors will interact with your space\'s unique characteristics.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Personalized Palette Creation",
      duration: "30-40 minutes",
      icon: "Palette",
      description: "We create a custom color palette that perfectly matches your vision and space.",
      details: [
        "Primary and accent color selection",
        "Color flow between connected spaces",
        "Finish recommendations (matte, satin, semi-gloss)",
        "Coordination with existing elements",
        "Alternative options and variations"
      ],
      outcome: "A complete, personalized color palette with professional recommendations and samples.",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop"
    }
  ];

  const consultationTypes = [
    {
      type: "In-Home Consultation",
      icon: "Home",
      duration: "90-120 minutes",
      price: "Free with painting project",
      features: [
        "Complete lighting assessment",
        "Architectural analysis",
        "Large paint samples provided",
        "Detailed written recommendations",
        "Follow-up support included"
      ],
      bestFor: "Comprehensive projects, multiple rooms, or complex color decisions"
    },
    {
      type: "Virtual Consultation",
      icon: "Video",
      duration: "60-75 minutes",
      price: "$75 (credited toward project)",
      features: [
        "Video walkthrough of your space",
        "Digital color palette delivery",
        "Lighting guidance and tips",
        "Shopping list with paint codes",
        "Email follow-up support"
      ],
      bestFor: "Single rooms, color updates, or preliminary planning"
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="ClipboardList" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Our Consultation Process</h3>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Our systematic approach ensures you get the perfect colors for your space, 
          lifestyle, and vision. Every consultation is tailored to your unique needs.
        </p>
      </div>
      {/* Process Steps */}
      <div className="p-8">
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-text-primary mb-6 text-center">
            Step-by-Step Process
          </h4>
          
          {/* Step Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2 bg-muted rounded-xl p-2">
              {processSteps?.map((step, index) => (
                <button
                  key={step?.id}
                  onClick={() => setActiveStep(index)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeStep === index
                      ? 'bg-primary text-white shadow-soft'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white'
                  }`}
                >
                  <Icon name={step?.icon} size={16} />
                  <span className="hidden sm:inline">Step {step?.id}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Step Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <Icon name={processSteps?.[activeStep]?.icon} size={24} color="white" />
                </div>
                <div>
                  <h5 className="text-xl font-bold text-text-primary">{processSteps?.[activeStep]?.title}</h5>
                  <p className="text-sm text-text-secondary">
                    <Icon name="Clock" size={14} className="inline mr-1" />
                    {processSteps?.[activeStep]?.duration}
                  </p>
                </div>
              </div>
              
              <p className="text-text-secondary mb-6">{processSteps?.[activeStep]?.description}</p>
              
              <div className="space-y-3 mb-6">
                <h6 className="font-semibold text-text-primary">What We Cover:</h6>
                {processSteps?.[activeStep]?.details?.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{detail}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-accent/10 rounded-xl p-4">
                <h6 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Icon name="Target" size={16} className="mr-2 text-accent" />
                  Step Outcome
                </h6>
                <p className="text-sm text-text-secondary">{processSteps?.[activeStep]?.outcome}</p>
              </div>
            </div>
            
            <div>
              <div className="relative overflow-hidden rounded-xl shadow-soft">
                <img
                  src={processSteps?.[activeStep]?.image}
                  alt={processSteps?.[activeStep]?.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-sm font-medium text-text-primary">
                      Step {activeStep + 1} of {processSteps?.length}
                    </p>
                    <div className="w-full bg-muted rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                        style={{ width: `${((activeStep + 1) / processSteps?.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Consultation Types */}
        <div className="border-t border-border pt-8">
          <h4 className="text-xl font-semibold text-text-primary mb-6 text-center">
            Choose Your Consultation Type
          </h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            {consultationTypes?.map((consultation, index) => (
              <div key={index} className="bg-muted rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <Icon name={consultation?.icon} size={24} color="white" />
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-text-primary">{consultation?.type}</h5>
                    <p className="text-sm text-text-secondary">
                      <Icon name="Clock" size={14} className="inline mr-1" />
                      {consultation?.duration}
                    </p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-text-secondary">Investment:</span>
                    <span className="text-lg font-bold text-primary">{consultation?.price}</span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  {consultation?.features?.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-2">
                      <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-white rounded-lg p-3 mb-4">
                  <p className="text-xs text-text-secondary">
                    <Icon name="Info" size={14} className="inline mr-1 text-primary" />
                    <strong>Best for:</strong> {consultation?.bestFor}
                  </p>
                </div>
                
                <Button
                  variant={index === 0 ? "default" : "outline"}
                  fullWidth
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Book {consultation?.type}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationProcess;