import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const QualityCommitment = () => {
  const qualityStandards = [
    {
      icon: "Layers",
      title: "Premium Material Selection",
      description: "We partner with leading paint manufacturers to source only the highest quality paints, primers, and finishes.",
      details: [
        "Sherwin-Williams Pro Series",
        "Benjamin Moore Advance",
        "Eco-friendly low-VOC options",
        "Specialty finishes and textures"
      ]
    },
    {
      icon: "Settings",
      title: "Surface Preparation Standards",
      description: "Proper preparation is the foundation of any lasting paint job. Our multi-step process ensures optimal adhesion and longevity.",
      details: [
        "Thorough cleaning and degreasing",
        "Professional sanding and smoothing",
        "Crack filling and surface repair",
        "Premium primer application"
      ]
    },
    {
      icon: "Eye",
      title: "Quality Inspection Process",
      description: "Every project undergoes rigorous quality checks at multiple stages to ensure flawless results.",
      details: [
        "Pre-work site assessment",
        "Mid-project progress reviews",
        "Final quality walkthrough",
        "Client satisfaction confirmation"
      ]
    },
    {
      icon: "Shield",
      title: "Satisfaction Guarantee",
      description: "We stand behind our work with comprehensive warranties and satisfaction guarantees.",
      details: [
        "2-year workmanship warranty",
        "Material defect coverage",
        "Touch-up service included",
        "100% satisfaction guarantee"
      ]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Assessment",
      description: "Comprehensive evaluation of surfaces, lighting, and client preferences",
      icon: "Search"
    },
    {
      step: "02",
      title: "Color Consultation",
      description: "Professional color matching and recommendation based on space psychology",
      icon: "Palette"
    },
    {
      step: "03",
      title: "Surface Preparation",
      description: "Meticulous cleaning, repair, and priming for optimal paint adhesion",
      icon: "Tool"
    },
    {
      step: "04",
      title: "Professional Application",
      description: "Expert painting using proven techniques and premium equipment",
      icon: "Brush"
    },
    {
      step: "05",
      title: "Quality Inspection",
      description: "Thorough review and touch-ups to ensure perfect finish",
      icon: "CheckCircle"
    },
    {
      step: "06",
      title: "Final Walkthrough",
      description: "Client review and satisfaction confirmation before project completion",
      icon: "Award"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Our Quality Commitment
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Quality isn't just a promise—it's our process. Every project follows our proven standards to ensure exceptional, long-lasting results.
          </p>
        </div>

        {/* Quality Standards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {qualityStandards?.map((standard, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-premium transition-all duration-300">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-brand-orange rounded-xl flex items-center justify-center">
                  <Icon name={standard?.icon} size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">{standard?.title}</h3>
                </div>
              </div>
              
              <p className="text-text-secondary mb-6 leading-relaxed">{standard?.description}</p>
              
              <div className="space-y-3">
                {standard?.details?.map((detail, detailIndex) => (
                  <div key={detailIndex} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-text-secondary">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-text-primary mb-4">Our Quality Process</h3>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Every project follows our systematic 6-step process designed to deliver exceptional results consistently.
            </p>
          </div>

          <div className="relative">
            {/* Process Steps */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps?.map((process, index) => (
                <div key={index} className="relative">
                  <div className="bg-white rounded-xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 h-full">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name={process.icon} size={20} className="text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-primary">{process.step}</div>
                    </div>
                    <h4 className="font-semibold text-text-primary mb-3">{process.title}</h4>
                    <p className="text-sm text-text-secondary leading-relaxed">{process.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quality Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">Behind the Scenes Excellence</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                Our commitment to quality extends beyond what's visible. From color matching precision to final touch-ups, every detail matters in creating transformations that last.
              </p>
            </div>

            {/* Quality Metrics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-soft">
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-text-secondary">Client Satisfaction</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-soft">
                <div className="text-3xl font-bold text-accent mb-2">2 Year</div>
                <div className="text-sm text-text-secondary">Warranty Coverage</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-soft">
                <div className="text-3xl font-bold text-brand-orange mb-2">500+</div>
                <div className="text-sm text-text-secondary">Quality Projects</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-soft">
                <div className="text-3xl font-bold text-warning mb-2">Zero</div>
                <div className="text-sm text-text-secondary">Quality Complaints</div>
              </div>
            </div>

            {/* Quality Promise */}
            <div className="bg-white rounded-xl p-6 border-l-4 border-primary shadow-soft">
              <h4 className="font-semibold text-text-primary mb-2 flex items-center">
                <Icon name="Shield" size={18} className="text-primary mr-2" />
                Our Quality Promise
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                If you're not completely satisfied with our work, we'll make it right. Our quality guarantee covers both materials and workmanship, ensuring your investment is protected.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
                alt="RS Colorwala quality inspection process"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=200&fit=crop"
                  alt="Premium paint materials"
                  className="w-full h-32 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=200&fit=crop"
                  alt="Professional painting tools"
                  className="w-full h-32 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityCommitment;