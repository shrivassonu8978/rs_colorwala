import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PhilosophySection = () => {
  const philosophyPoints = [
    {
      icon: "Palette",
      title: "Color Psychology Expertise",
      description: "We understand that colors affect mood, productivity, and well-being. Our approach goes beyond aesthetics to create environments that positively impact daily life.",
      example: "A client's home office was transformed with calming blues and energizing greens, resulting in increased productivity and reduced stress levels."
    },
    {
      icon: "Heart",
      title: "Emotional Connection",
      description: "Every space tells a story. We help clients express their personality and create emotional connections with their environments through thoughtful color choices.",
      example: "A family kitchen became the heart of the home with warm, inviting colors that encouraged gathering and conversation."
    },
    {
      icon: "Lightbulb",
      title: "Innovation & Creativity",
      description: "We blend traditional craftsmanship with innovative techniques and creative solutions to achieve unique, personalized results for every project.",
      example: "Custom color matching and specialty finishes helped a restaurant create a unique ambiance that became their signature brand element."
    },
    {
      icon: "Shield",
      title: "Quality & Durability",
      description: "Our commitment to quality means using premium materials and proven techniques that ensure beautiful, long-lasting results that stand the test of time.",
      example: "A commercial building\'s exterior has maintained its vibrant appearance for over 5 years thanks to our premium paint selection and application process."
    }
  ];

  const coreValues = [
    {
      icon: "Target",
      title: "Precision",
      description: "Every brushstroke matters. We approach each project with meticulous attention to detail."
    },
    {
      icon: "Handshake",
      title: "Trust",
      description: "Building lasting relationships through transparency, reliability, and honest communication."
    },
    {
      icon: "Zap",
      title: "Innovation",
      description: "Continuously evolving our techniques and embracing new technologies for better results."
    },
    {
      icon: "Award",
      title: "Excellence",
      description: "Setting the highest standards and consistently delivering exceptional quality."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Philosophy Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Our Philosophy: Adding Colors, Adding Life
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            At RS Colorwala, we believe that color is life's most accessible luxury. Our philosophy centers on the transformative power of color to enhance not just spaces, but the lives of those who inhabit them.
          </p>
        </div>

        {/* Main Philosophy Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary/5 to-brand-orange/5 rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-brand-orange rounded-xl flex items-center justify-center">
                  <Icon name="Quote" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">Our Core Belief</h3>
                  <p className="text-text-secondary">The foundation of everything we do</p>
                </div>
              </div>
              <blockquote className="text-lg text-text-primary font-medium italic leading-relaxed">
                "Color has the unique ability to transform not just the appearance of a space, but the entire experience of living or working within it. When we add colors, we're not just painting walls—we're adding life, energy, and possibility."
              </blockquote>
              <cite className="block text-right text-text-secondary mt-4">— Rajesh Sharma, Founder</cite>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {coreValues?.map((value, index) => (
                <div key={index} className="bg-muted rounded-xl p-4 hover:bg-white hover:shadow-soft transition-all duration-300">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <Icon name={value?.icon} size={18} className="text-primary" />
                  </div>
                  <h4 className="font-semibold text-text-primary mb-2">{value?.title}</h4>
                  <p className="text-sm text-text-secondary">{value?.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=500&fit=crop"
                alt="RS Colorwala team discussing color philosophy with client"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-premium border border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">6+</div>
                <div className="text-sm text-text-secondary">Years of Philosophy</div>
                <div className="text-sm text-text-secondary">in Practice</div>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy in Action */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-text-primary mb-4">Philosophy in Action</h3>
            <p className="text-text-secondary max-w-2xl mx-auto">
              See how our philosophy translates into real-world transformations that impact our clients' daily lives.
            </p>
          </div>

          <div className="space-y-8">
            {philosophyPoints?.map((point, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <Icon name={point?.icon} size={20} color="white" />
                      </div>
                      <h4 className="text-xl font-bold text-text-primary">{point?.title}</h4>
                    </div>
                    <p className="text-text-secondary leading-relaxed mb-6">{point?.description}</p>
                    
                    <div className="bg-white rounded-lg p-4 border-l-4 border-accent">
                      <h5 className="font-semibold text-text-primary mb-2 flex items-center">
                        <Icon name="CheckCircle" size={16} className="text-accent mr-2" />
                        Real Impact Example
                      </h5>
                      <p className="text-sm text-text-secondary italic">{point?.example}</p>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="rounded-xl overflow-hidden shadow-soft">
                    <Image
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1586023492552-29d7e7205020' : index === 1 ? '1556909114-f6e7ad7d3136' : index === 2 ? '1571624436279-b272aff752b5' : '1560448204-e1a5b0e2ac5b'}?w=500&h=300&fit=crop`}
                      alt={`${point?.title} example`}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Summary */}
        <div className="mt-16 bg-gradient-to-r from-primary to-brand-orange rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">The RS Colorwala Difference</h3>
          <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed">
            When you choose RS Colorwala, you're not just hiring painters—you're partnering with color transformation specialists who understand that the right colors can change how you feel, work, and live in your space. That's the power of adding colors and adding life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;