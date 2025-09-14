import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Sharma",
      role: "Founder & Master Craftsman",
      experience: "15+ Years",
      specialty: "Color Psychology & Premium Finishes",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      bio: "Rajesh founded RS Colorwala with a vision to transform painting from a service into an art form. His expertise in color psychology helps clients create spaces that truly reflect their personality.",
      certifications: ["Master Painter Certification", "Color Consultant License", "Business Leadership"],
      socialLinks: {
        linkedin: "#",
        email: "rajesh@rscolorwala.com"
      }
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Lead Color Consultant",
      experience: "8+ Years",
      specialty: "Interior Design & Color Coordination",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      bio: "Priya brings an artistic eye and technical expertise to every project. She specializes in creating harmonious color schemes that enhance both aesthetics and functionality.",
      certifications: ["Interior Design Diploma", "Color Theory Specialist", "Client Relations"],
      socialLinks: {
        linkedin: "#",
        email: "priya@rscolorwala.com"
      }
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "Senior Project Manager",
      experience: "10+ Years",
      specialty: "Commercial Projects & Quality Control",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      bio: "Amit ensures every project meets our exacting standards. His attention to detail and project management skills guarantee timely completion without compromising quality.",
      certifications: ["Project Management Professional", "Quality Control Specialist", "Safety Coordinator"],
      socialLinks: {
        linkedin: "#",
        email: "amit@rscolorwala.com"
      }
    },
    {
      id: 4,
      name: "Sneha Reddy",
      role: "Customer Experience Manager",
      experience: "6+ Years",
      specialty: "Client Relations & Consultation",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      bio: "Sneha is the heart of our customer service. She ensures every client feels heard, understood, and completely satisfied with their transformation journey.",
      certifications: ["Customer Service Excellence", "Communication Specialist", "Consultation Training"],
      socialLinks: {
        linkedin: "#",
        email: "sneha@rscolorwala.com"
      }
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Behind every successful transformation is a team of passionate professionals dedicated to bringing your color vision to life with expertise and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers?.map((member) => (
            <div key={member?.id} className="group">
              <div className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-premium transition-all duration-300 transform hover:-translate-y-2">
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-primary/10 group-hover:ring-primary/20 transition-all duration-300">
                    <Image
                      src={member?.image}
                      alt={`${member?.name} - ${member?.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                    {member?.experience}
                  </div>
                </div>

                {/* Member Info */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold text-text-primary mb-1">{member?.name}</h3>
                  <p className="text-primary font-medium mb-2">{member?.role}</p>
                  <p className="text-sm text-text-secondary mb-3">{member?.specialty}</p>
                </div>

                {/* Bio */}
                <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
                  {member?.bio}
                </p>

                {/* Certifications */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center">
                    <Icon name="Award" size={14} className="mr-1" />
                    Certifications
                  </h4>
                  <div className="space-y-1">
                    {member?.certifications?.map((cert, index) => (
                      <div key={index} className="text-xs text-text-secondary bg-muted px-2 py-1 rounded-md">
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-center justify-center space-x-3 pt-4 border-t border-border">
                  <a
                    href={member?.socialLinks?.linkedin}
                    className="w-8 h-8 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                    aria-label={`${member?.name} LinkedIn profile`}
                  >
                    <Icon name="Linkedin" size={16} />
                  </a>
                  <a
                    href={`mailto:${member?.socialLinks?.email}`}
                    className="w-8 h-8 bg-accent/10 hover:bg-accent text-accent hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                    aria-label={`Email ${member?.name}`}
                  >
                    <Icon name="Mail" size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Values */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-soft">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-8">Our Team Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" size={24} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Passion for Excellence</h4>
              <p className="text-sm text-text-secondary">Every team member is passionate about delivering exceptional results that exceed expectations.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={24} className="text-accent" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Collaborative Spirit</h4>
              <p className="text-sm text-text-secondary">We work together as a unified team, combining our diverse skills for the best outcomes.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Star" size={24} className="text-brand-orange" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Continuous Learning</h4>
              <p className="text-sm text-text-secondary">We stay updated with the latest trends, techniques, and technologies in color and design.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;