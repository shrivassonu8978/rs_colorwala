import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const BookingIntegration = () => {
  const [selectedService, setSelectedService] = useState('in-home');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    preferredDate: '',
    preferredTime: '',
    projectType: '',
    roomCount: '',
    timeline: '',
    budget: '',
    additionalInfo: '',
    marketingConsent: false
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});

  const consultationTypes = [
    {
      id: 'in-home',
      name: 'In-Home Consultation',
      icon: 'Home',
      duration: '90-120 minutes',
      price: 'Free with painting project',
      description: 'Complete on-site color consultation with lighting assessment and paint samples.',
      features: [
        'Comprehensive lighting analysis',
        'Large paint samples provided',
        'Architectural feature assessment',
        'Written color recommendations',
        'Follow-up support included'
      ]
    },
    {
      id: 'virtual',
      name: 'Virtual Consultation',
      icon: 'Video',
      duration: '60-75 minutes',
      price: '$75 (credited toward project)',
      description: 'Professional color consultation via video call with digital palette delivery.',
      features: [
        'Video walkthrough of your space',
        'Digital color palette delivery',
        'Lighting guidance and tips',
        'Shopping list with paint codes',
        'Email follow-up support'
      ]
    }
  ];

  const projectTypeOptions = [
    { value: 'interior-single', label: 'Single Interior Room' },
    { value: 'interior-multiple', label: 'Multiple Interior Rooms' },
    { value: 'interior-whole-home', label: 'Whole Home Interior' },
    { value: 'exterior-only', label: 'Exterior Only' },
    { value: 'interior-exterior', label: 'Interior & Exterior' },
    { value: 'commercial', label: 'Commercial Space' }
  ];

  const roomCountOptions = [
    { value: '1', label: '1 Room' },
    { value: '2-3', label: '2-3 Rooms' },
    { value: '4-6', label: '4-6 Rooms' },
    { value: '7-10', label: '7-10 Rooms' },
    { value: '10+', label: '10+ Rooms' }
  ];

  const timelineOptions = [
    { value: 'asap', label: 'As soon as possible' },
    { value: '1-2-weeks', label: 'Within 1-2 weeks' },
    { value: '1-month', label: 'Within 1 month' },
    { value: '2-3-months', label: '2-3 months' },
    { value: '6-months', label: 'Within 6 months' },
    { value: 'planning', label: 'Just planning ahead' }
  ];

  const budgetOptions = [
    { value: 'under-2k', label: 'Under $2,000' },
    { value: '2k-5k', label: '$2,000 - $5,000' },
    { value: '5k-10k', label: '$5,000 - $10,000' },
    { value: '10k-20k', label: '$10,000 - $20,000' },
    { value: '20k-plus', label: '$20,000+' },
    { value: 'not-sure', label: 'Not sure yet' }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
      if (!formData?.email?.trim()) newErrors.email = 'Email is required';
      if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
      if (selectedService === 'in-home') {
        if (!formData?.address?.trim()) newErrors.address = 'Address is required for in-home consultation';
        if (!formData?.city?.trim()) newErrors.city = 'City is required';
        if (!formData?.zipCode?.trim()) newErrors.zipCode = 'ZIP code is required';
      }
    }
    
    if (step === 2) {
      if (!formData?.projectType) newErrors.projectType = 'Please select a project type';
      if (!formData?.roomCount) newErrors.roomCount = 'Please specify number of rooms';
      if (!formData?.timeline) newErrors.timeline = 'Please select your timeline';
      if (!formData?.budget) newErrors.budget = 'Please select your budget range';
    }
    
    if (step === 3) {
      if (!formData?.preferredDate) newErrors.preferredDate = 'Please select a preferred date';
      if (!formData?.preferredTime) newErrors.preferredTime = 'Please select a preferred time';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateStep(currentStep)) {
      // Here you would typically send the data to your booking system
      console.log('Booking submitted:', { selectedService, ...formData });
      alert('Thank you! Your consultation has been scheduled. We\'ll contact you within 24 hours to confirm.');
    }
  };

  const currentConsultation = consultationTypes?.find(type => type?.id === selectedService);

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Calendar" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Book Your Color Consultation</h3>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Schedule your personalized color consultation today. Choose between in-home or virtual options 
          to get expert guidance tailored to your space and lifestyle.
        </p>
      </div>
      <div className="p-8">
        {/* Consultation Type Selection */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-text-primary mb-4 text-center">
            Choose Your Consultation Type
          </h4>
          <div className="grid md:grid-cols-2 gap-6">
            {consultationTypes?.map((type) => (
              <div
                key={type?.id}
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  selectedService === type?.id
                    ? 'border-primary bg-primary/5 shadow-soft'
                    : 'border-border hover:border-primary/50 hover:bg-primary/5'
                }`}
                onClick={() => setSelectedService(type?.id)}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedService === type?.id ? 'bg-primary text-white' : 'bg-muted text-primary'
                  }`}>
                    <Icon name={type?.icon} size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-primary">{type?.name}</h5>
                    <p className="text-sm text-text-secondary">{type?.duration}</p>
                  </div>
                  {selectedService === type?.id && (
                    <Icon name="Check" size={20} className="text-primary ml-auto" />
                  )}
                </div>
                
                <div className="mb-4">
                  <p className="text-lg font-bold text-primary mb-2">{type?.price}</p>
                  <p className="text-sm text-text-secondary">{type?.description}</p>
                </div>
                
                <div className="space-y-2">
                  {type?.features?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit}>
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3]?.map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step
                      ? 'bg-primary text-white' :'bg-muted text-text-secondary'
                  }`}>
                    {currentStep > step ? <Icon name="Check" size={16} /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-1 mx-2 ${
                      currentStep > step ? 'bg-primary' : 'bg-muted'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <p className="text-sm text-text-secondary">
                Step {currentStep} of 3: {
                  currentStep === 1 ? 'Contact Information' :
                  currentStep === 2 ? 'Project Details': 'Schedule Consultation'
                }
              </p>
            </div>
          </div>

          {/* Step 1: Contact Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  type="text"
                  value={formData?.firstName}
                  onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                  error={errors?.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  type="text"
                  value={formData?.lastName}
                  onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                  error={errors?.lastName}
                  required
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  error={errors?.email}
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData?.phone}
                  onChange={(e) => handleInputChange('phone', e?.target?.value)}
                  error={errors?.phone}
                  required
                />
              </div>

              {selectedService === 'in-home' && (
                <>
                  <Input
                    label="Street Address"
                    type="text"
                    value={formData?.address}
                    onChange={(e) => handleInputChange('address', e?.target?.value)}
                    error={errors?.address}
                    required
                  />
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="City"
                      type="text"
                      value={formData?.city}
                      onChange={(e) => handleInputChange('city', e?.target?.value)}
                      error={errors?.city}
                      required
                    />
                    <Input
                      label="ZIP Code"
                      type="text"
                      value={formData?.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e?.target?.value)}
                      error={errors?.zipCode}
                      required
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 2: Project Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <Select
                label="Project Type"
                options={projectTypeOptions}
                value={formData?.projectType}
                onChange={(value) => handleInputChange('projectType', value)}
                error={errors?.projectType}
                required
              />
              
              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Number of Rooms"
                  options={roomCountOptions}
                  value={formData?.roomCount}
                  onChange={(value) => handleInputChange('roomCount', value)}
                  error={errors?.roomCount}
                  required
                />
                <Select
                  label="Timeline"
                  options={timelineOptions}
                  value={formData?.timeline}
                  onChange={(value) => handleInputChange('timeline', value)}
                  error={errors?.timeline}
                  required
                />
              </div>
              
              <Select
                label="Budget Range"
                options={budgetOptions}
                value={formData?.budget}
                onChange={(value) => handleInputChange('budget', value)}
                error={errors?.budget}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Additional Information
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  rows="4"
                  placeholder="Tell us about your color preferences, style goals, or any specific challenges..."
                  value={formData?.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e?.target?.value)}
                ></textarea>
              </div>
            </div>
          )}

          {/* Step 3: Schedule */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Preferred Date"
                  type="date"
                  value={formData?.preferredDate}
                  onChange={(e) => handleInputChange('preferredDate', e?.target?.value)}
                  error={errors?.preferredDate}
                  min={new Date()?.toISOString()?.split('T')?.[0]}
                  required
                />
                <Select
                  label="Preferred Time"
                  options={timeSlots?.map(time => ({ value: time, label: time }))}
                  value={formData?.preferredTime}
                  onChange={(value) => handleInputChange('preferredTime', value)}
                  error={errors?.preferredTime}
                  required
                />
              </div>
              
              <div className="bg-muted rounded-xl p-6">
                <h5 className="font-semibold text-text-primary mb-4">Consultation Summary</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Service:</span>
                    <span className="text-text-primary font-medium">{currentConsultation?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Duration:</span>
                    <span className="text-text-primary font-medium">{currentConsultation?.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Investment:</span>
                    <span className="text-text-primary font-medium">{currentConsultation?.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Project Type:</span>
                    <span className="text-text-primary font-medium">
                      {projectTypeOptions?.find(opt => opt?.value === formData?.projectType)?.label}
                    </span>
                  </div>
                </div>
              </div>
              
              <Checkbox
                label="I agree to receive marketing communications from RS Colorwala about color trends, tips, and special offers."
                checked={formData?.marketingConsent}
                onChange={(e) => handleInputChange('marketingConsent', e?.target?.checked)}
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            
            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={handleNext}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next Step
              </Button>
            ) : (
              <Button
                type="submit"
                iconName="Calendar"
                iconPosition="left"
              >
                Schedule Consultation
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingIntegration;