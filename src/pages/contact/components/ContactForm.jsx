import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    projectType: '',
    propertyType: '',
    timeline: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const projectTypeOptions = [
    { value: 'interior', label: 'Interior Painting' },
    { value: 'exterior', label: 'Exterior Painting' },
    { value: 'commercial', label: 'Commercial Painting' },
    { value: 'specialty', label: 'Specialty Finishes' },
    { value: 'consultation', label: 'Color Consultation Only' },
    { value: 'maintenance', label: 'Paint Maintenance' },
    { value: 'other', label: 'Other / Not Sure' }
  ];

  const propertyTypeOptions = [
    { value: 'single-family', label: 'Single Family Home' },
    { value: 'condo', label: 'Condo/Townhouse' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'office', label: 'Office Building' },
    { value: 'retail', label: 'Retail Space' },
    { value: 'restaurant', label: 'Restaurant/Hospitality' },
    { value: 'other', label: 'Other' }
  ];

  const timelineOptions = [
    { value: 'asap', label: 'As Soon As Possible' },
    { value: '1-2weeks', label: 'Within 1-2 Weeks' },
    { value: '1month', label: 'Within 1 Month' },
    { value: '2-3months', label: '2-3 Months' },
    { value: 'flexible', label: 'Flexible Timeline' },
    { value: 'planning', label: 'Just Planning Ahead' }
  ];

  const budgetOptions = [
    { value: 'under-1k', label: 'Under $1,000' },
    { value: '1k-3k', label: '$1,000 - $3,000' },
    { value: '3k-5k', label: '$3,000 - $5,000' },
    { value: '5k-10k', label: '$5,000 - $10,000' },
    { value: '10k-plus', label: '$10,000+' },
    { value: 'not-sure', label: 'Not Sure Yet' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        projectType: '',
        propertyType: '',
        timeline: '',
        budget: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center bg-success/10 border border-success/20 rounded-2xl p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-success/20 rounded-full mb-4">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Thank You for Reaching Out!
            </h2>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              We've received your project inquiry and will contact you within 2 hours during business hours. 
              Our team is excited to help transform your space with professional painting services.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="default"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.location.href = 'tel:+1-555-PAINT-RS'}
              >
                Call Us Now
              </Button>
              <Button
                variant="outline"
                iconName="ArrowLeft"
                iconPosition="left"
                onClick={() => setSubmitStatus(null)}
              >
                Send Another Message
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Tell Us About Your Project
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            The more details you share, the better we can prepare for our consultation. 
            Don't worry if you're not sure about everything - we'll help you figure it out!
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-background rounded-xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
              <Icon name="User" size={20} className="text-primary" />
              <span>Contact Information</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                name="name"
                value={formData?.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
              
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
              />
              
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData?.phone}
                onChange={handleInputChange}
                placeholder="+918888888888"
                required
              />
              
              <Input
                label="Address (Area)"
                type="text"
                name="address"
                value={formData?.address}
                onChange={handleInputChange}
                placeholder="Enter your area or full address"
                required
              />
            </div>
          </div>
          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              variant="default"
              size="lg"
              loading={isSubmitting}
              iconName="Send"
              iconPosition="right"
              className="px-8"
            >
              {isSubmitting ? 'Sending Your Message...' : 'Send Inquiry'}
            </Button>
            <p className="text-sm text-text-secondary mt-4">
              By submitting this form, you agree to receive communication from RS Colorwala about your inquiry.
            </p>
          </div>

          {submitStatus === 'error' && (
            <div className="bg-error/10 border border-error/20 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center space-x-2 text-error">
                <Icon name="AlertCircle" size={20} />
                <span className="font-medium">Something went wrong. Please try again or call us directly.</span>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;