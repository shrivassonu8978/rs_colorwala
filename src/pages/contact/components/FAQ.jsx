import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqCategories = [
    {
      category: 'Getting Started',
      icon: 'HelpCircle',
      questions: [
        {
          question: 'How do I get a quote for my painting project?',
          answer: `Getting a quote is easy! You can call us at (555) PAINT-RS, fill out our online form, or schedule a free consultation. We prefer to see your space in person to provide the most accurate estimate, as factors like surface condition, prep work needed, and architectural details all affect pricing. Our quotes are always free and come with no obligation.`
        },
        {
          question: 'Do you provide free estimates and consultations?',
          answer: `Yes! All estimates and color consultations are completely free. We believe in earning your business through expertise and quality, not by charging for the privilege of considering us. Our consultations typically take 30-45 minutes and include color recommendations, timeline discussion, and a detailed written estimate.`
        },
        {
          question: 'What information should I have ready when I call?',
          answer: `To help us prepare for your consultation, it's helpful to know: the type of project (interior/exterior), approximate square footage or number of rooms, your preferred timeline, any color preferences or inspiration, and any specific challenges like high ceilings or surface damage. Don't worry if you don't have all these details - we'll help you figure it out!`
        }
      ]
    },
    {
      category: 'Scheduling & Timeline',
      icon: 'Calendar',
      questions: [
        {
          question: 'How far in advance should I schedule my project?',
          answer: `For interior projects, we typically book 2-3 weeks out during regular season and 4-6 weeks during peak season (spring/summer). Exterior projects may require longer lead times due to weather considerations. However, we always try to accommodate urgent needs and emergency situations. The earlier you contact us, the more flexibility we have with scheduling.`
        },
        {
          question: 'Do you work weekends and evenings?',
          answer: `Our standard work hours are Monday-Friday 8AM-6PM and Saturday 9AM-4PM. For commercial clients or special circumstances, we can arrange evening and weekend work. There may be additional charges for non-standard hours, but we're committed to working around your schedule when possible.`
        },
        {
          question: 'What happens if weather affects my exterior project?',
          answer: `Weather is always a consideration for exterior painting. We monitor forecasts closely and will reschedule if conditions aren't ideal for quality results. We need temperatures between 50-85°F and no precipitation for at least 24 hours after application. If weather delays occur, we'll communicate immediately and adjust the schedule accordingly.`
        }
      ]
    },
    {
      category: 'Pricing & Payment',icon: 'DollarSign',
      questions: [
        {
          question: 'How do you determine pricing for painting projects?',answer: `Our pricing is based on several factors: surface area to be painted, surface condition and prep work required, type and quality of paint selected, complexity of the project (trim work, multiple colors, etc.), and timeline requirements. We provide detailed, itemized estimates so you understand exactly what you're paying for. No hidden fees, ever.`
        },
        {
          question: 'Do you require payment upfront?',
          answer: `We typically require a small deposit (usually 10-20%) to secure your project date and order materials. The majority of payment is due upon project completion and your satisfaction. For larger commercial projects, we may arrange a progress payment schedule. We accept cash, check, and all major credit cards.`
        },
        {
          question: 'Are there any hidden fees or surprise charges?',
          answer: `Absolutely not. Our estimates include all labor, materials, prep work, and cleanup. The only time additional charges might occur is if you request changes to the original scope of work, or if we discover unexpected issues (like extensive damage) that we discuss with you before proceeding. Transparency is one of our core values.`
        }
      ]
    },
    {
      category: 'Services & Process',
      icon: 'Wrench',
      questions: [
        {
          question: 'What types of painting services do you offer?',
          answer: `We offer comprehensive painting services including interior and exterior residential painting, commercial painting, specialty finishes (faux, textured, decorative), cabinet refinishing, deck and fence staining, pressure washing, and minor drywall repair. We also provide color consultation services to help you choose the perfect colors for your space.`
        },
        {
          question: 'Do you handle prep work and cleanup?',
          answer: `Yes! Proper preparation is crucial for lasting results, so we handle all necessary prep work including cleaning, sanding, patching, priming, and protecting your belongings and landscaping. We also complete thorough cleanup daily and a final detailed cleanup upon project completion. You shouldn't have to lift a finger except to enjoy your newly painted space.`
        },
        {
          question: 'What brands of paint do you use?',answer: `We primarily use premium brands like Sherwin-Williams, Benjamin Moore, and Behr, but we're happy to work with your preferred brand if you have one. We'll recommend the best paint type and quality level based on your specific needs, budget, and the surfaces being painted. Quality paint is an investment that pays off in durability and appearance.`
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const faqIndex = categoryIndex * 1000 + questionIndex;
    setOpenFAQ(openFAQ === faqIndex ? null : faqIndex);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We've compiled answers to the most common questions about our painting services, 
            process, and what you can expect when working with RS Colorwala.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqCategories?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-card rounded-xl shadow-soft border border-border overflow-hidden">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-primary/5 to-accent/5 px-6 py-4 border-b border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={category?.icon} size={18} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary">
                    {category?.category}
                  </h3>
                </div>
              </div>

              {/* Questions */}
              <div className="divide-y divide-border">
                {category?.questions?.map((faq, questionIndex) => {
                  const faqIndex = categoryIndex * 1000 + questionIndex;
                  const isOpen = openFAQ === faqIndex;
                  
                  return (
                    <div key={questionIndex}>
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left hover:bg-muted/50 transition-colors duration-300 focus:outline-none focus:bg-muted/50"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-medium text-text-primary pr-4">
                            {faq?.question}
                          </h4>
                          <Icon 
                            name={isOpen ? "ChevronUp" : "ChevronDown"} 
                            size={20} 
                            className={`text-text-secondary transition-transform duration-300 flex-shrink-0 ${
                              isOpen ? 'transform rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>
                      <div className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="px-6 pb-4">
                          <p className="text-text-secondary leading-relaxed">
                            {faq?.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center">
          <div className="bg-card rounded-xl p-8 shadow-soft border border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Icon name="MessageCircle" size={32} className="text-primary" />
            </div>
            
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Still Have Questions?
            </h3>
            
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Don't see your question answered here? We're always happy to provide more information 
              about our services, process, or anything else related to your painting project.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="tel:+1-555-PAINT-RS"
                className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Phone" size={20} />
                <span>Call Us: (555) PAINT-RS</span>
              </a>
              
              <a
                href="mailto:hello@rscolorwala.com"
                className="inline-flex items-center space-x-2 bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 shadow-soft hover:shadow-premium"
              >
                <Icon name="Mail" size={20} />
                <span>Email Your Question</span>
              </a>
            </div>
            
            <div className="mt-4 text-sm text-text-secondary">
              <Icon name="Clock" size={14} className="inline mr-1" />
              We typically respond to questions within 2 hours during business hours
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;