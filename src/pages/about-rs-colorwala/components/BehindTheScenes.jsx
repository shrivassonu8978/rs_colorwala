import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BehindTheScenes = () => {
  const [activeTab, setActiveTab] = useState('preparation');

  const processDetails = {
    preparation: {
      title: "Surface Preparation Mastery",
      description: "The foundation of every great paint job starts with meticulous surface preparation. Our team follows a systematic approach that ensures optimal paint adhesion and longevity.",
      steps: [
        {
          step: "01",
          title: "Surface Assessment",
          description: "Thorough inspection of all surfaces to identify repairs needed and determine the best preparation approach.",
          tools: ["Moisture meters", "Surface analyzers", "Inspection lights"]
        },
        {
          step: "02",
          title: "Cleaning & Degreasing",
          description: "Complete cleaning to remove dirt, grease, and contaminants that could affect paint adhesion.",
          tools: ["Professional cleaners", "Pressure washers", "Degreasing agents"]
        },
        {
          step: "03",
          title: "Repair & Smoothing",
          description: "Fill cracks, sand rough areas, and ensure all surfaces are smooth and ready for primer.",
          tools: ["Professional sanders", "Fillers", "Smoothing compounds"]
        },
        {
          step: "04",
          title: "Primer Application",
          description: "Apply high-quality primer specifically chosen for the surface type and paint system.",
          tools: ["Professional sprayers", "Premium brushes", "Specialty rollers"]
        }
      ],
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
    },
    colorMatching: {
      title: "Color Matching Precision",
      description: "Our color matching process combines advanced technology with artistic expertise to achieve perfect color harmony and consistency across your entire project.",
      steps: [
        {
          step: "01",
          title: "Digital Color Analysis",
          description: "Using spectrophotometers to analyze existing colors and create precise digital color profiles.",
          tools: ["Spectrophotometers", "Color matching software", "Digital color libraries"]
        },
        {
          step: "02",
          title: "Lighting Assessment",
          description: "Evaluating how colors will appear under different lighting conditions throughout the day.",
          tools: ["Light meters", "Color temperature analyzers", "Sample lighting setups"]
        },
        {
          step: "03",
          title: "Custom Mixing",
          description: "Precise color mixing using professional-grade equipment to ensure consistency across all batches.",
          tools: ["Automated mixing systems", "Color dispensers", "Quality control scales"]
        },
        {
          step: "04",
          title: "Test & Validation",
          description: "Creating test samples and validating colors in actual lighting conditions before full application.",
          tools: ["Test panels", "Color validation charts", "Client approval systems"]
        }
      ],
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=400&fit=crop"
    },
    application: {
      title: "Professional Application Techniques",
      description: "Our master craftsmen use proven techniques and professional-grade equipment to ensure flawless application and superior finish quality.",
      steps: [
        {
          step: "01",
          title: "Environment Control",
          description: "Controlling temperature, humidity, and dust to create optimal conditions for paint application.",
          tools: ["Climate monitors", "Air filtration", "Environmental controls"]
        },
        {
          step: "02",
          title: "Technique Selection",
          description: "Choosing the right application method based on surface type, paint characteristics, and desired finish.",
          tools: ["Professional sprayers", "Premium brushes", "Specialty rollers"]
        },
        {
          step: "03",
          title: "Systematic Application",
          description: "Following proven application patterns to ensure even coverage and eliminate visible seams or overlaps.",
          tools: ["Application guides", "Coverage meters", "Quality checkpoints"]
        },
        {
          step: "04",
          title: "Quality Monitoring",
          description: "Continuous monitoring during application to maintain consistency and address any issues immediately.",
          tools: ["Thickness gauges", "Gloss meters", "Coverage analyzers"]
        }
      ],
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop"
    },
    inspection: {
      title: "Final Quality Inspection",
      description: "Our comprehensive inspection process ensures every detail meets our exacting standards before we consider the project complete.",
      steps: [
        {
          step: "01",
          title: "Visual Inspection",
          description: "Detailed visual examination of all painted surfaces under various lighting conditions.",
          tools: ["Inspection lights", "Magnification tools", "Color comparison charts"]
        },
        {
          step: "02",
          title: "Technical Testing",
          description: "Measuring paint thickness, adhesion, and finish quality using professional testing equipment.",
          tools: ["Thickness gauges", "Adhesion testers", "Gloss meters"]
        },
        {
          step: "03",
          title: "Touch-up & Correction",
          description: "Addressing any imperfections or areas that don't meet our quality standards.",
          tools: ["Touch-up brushes", "Color matching tools", "Precision applicators"]
        },
        {
          step: "04",
          title: "Client Walkthrough",
          description: "Comprehensive review with the client to ensure complete satisfaction before project completion.",
          tools: ["Inspection checklists", "Documentation cameras", "Client feedback forms"]
        }
      ],
      image: "https://images.unsplash.com/photo-1560448204-e1a5b0e2ac5b?w=600&h=400&fit=crop"
    }
  };

  const tabs = [
    { id: 'preparation', label: 'Surface Prep', icon: 'Tool' },
    { id: 'colorMatching', label: 'Color Matching', icon: 'Palette' },
    { id: 'application', label: 'Application', icon: 'Brush' },
    { id: 'inspection', label: 'Quality Check', icon: 'Eye' }
  ];

  const qualityTools = [
    {
      name: "Spectrophotometer",
      purpose: "Precise color measurement and matching",
      benefit: "Ensures perfect color consistency"
    },
    {
      name: "Professional Spray Equipment",
      purpose: "Even, high-quality paint application",
      benefit: "Superior finish quality"
    },
    {
      name: "Environmental Controls",
      purpose: "Optimal painting conditions",
      benefit: "Consistent, durable results"
    },
    {
      name: "Quality Testing Tools",
      purpose: "Measuring thickness and adhesion",
      benefit: "Long-lasting paint performance"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Behind the Scenes Excellence
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover the meticulous processes, professional tools, and attention to detail that make RS Colorwala's work exceptional. Every step is designed to deliver superior, lasting results.
          </p>
        </div>

        {/* Process Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-white shadow-soft'
                    : 'bg-muted text-text-secondary hover:bg-white hover:text-text-primary hover:shadow-soft'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <span className="text-sm">{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Active Tab Content */}
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  {processDetails?.[activeTab]?.title}
                </h3>
                <p className="text-text-secondary mb-8 leading-relaxed">
                  {processDetails?.[activeTab]?.description}
                </p>

                <div className="space-y-6">
                  {processDetails?.[activeTab]?.steps?.map((step, index) => (
                    <div key={index} className="bg-white rounded-xl p-6 shadow-soft">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {step?.step}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-text-primary mb-2">{step?.title}</h4>
                          <p className="text-sm text-text-secondary mb-3 leading-relaxed">{step?.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {step?.tools?.map((tool, toolIndex) => (
                              <span key={toolIndex} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:sticky lg:top-8">
                <div className="rounded-2xl overflow-hidden shadow-premium">
                  <Image
                    src={processDetails?.[activeTab]?.image}
                    alt={processDetails?.[activeTab]?.title}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Tools */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-12">Professional Tools & Equipment</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityTools?.map((tool, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-premium transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Tool" size={24} className="text-primary" />
                </div>
                <h4 className="font-semibold text-text-primary mb-2">{tool?.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{tool?.purpose}</p>
                <div className="bg-white rounded-lg p-3 border-l-4 border-accent">
                  <p className="text-xs text-accent font-medium">{tool?.benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Commitment */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
                alt="Quality inspection process"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=200&fit=crop"
                  alt="Professional equipment"
                  className="w-full h-32 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=200&fit=crop"
                  alt="Quality testing"
                  className="w-full h-32 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">Attention to Every Detail</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                What sets RS Colorwala apart is our unwavering commitment to excellence in every aspect of our work. From the initial surface assessment to the final quality inspection, we maintain the highest standards throughout the entire process.
              </p>
            </div>

            {/* Detail Points */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="CheckCircle" size={16} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Systematic Approach</h4>
                  <p className="text-sm text-text-secondary">Every project follows our proven methodology to ensure consistent, exceptional results.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Target" size={16} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Precision Focus</h4>
                  <p className="text-sm text-text-secondary">We measure, test, and verify every aspect to achieve the exact results you envision.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Award" size={16} className="text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Quality Assurance</h4>
                  <p className="text-sm text-text-secondary">Multiple quality checkpoints ensure every detail meets our exacting standards.</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-primary to-brand-orange rounded-xl p-6 text-white">
              <h4 className="font-bold mb-2">Experience the Difference</h4>
              <p className="text-sm opacity-90 mb-4">
                See how our meticulous attention to detail and professional processes create superior results that last.
              </p>
              <a
                href="/color-consultation"
                className="bg-white text-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center"
              >
                <Icon name="Calendar" size={16} className="mr-2" />
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BehindTheScenes;