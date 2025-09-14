// import React from 'react';
// import Icon from '../../../components/AppIcon';

// const CompanyTimeline = () => {
//   const timelineEvents = [
//     {
//       year: "2018",
//       title: "Foundation & First Steps",
//       description: "RS Colorwala was founded with a vision to transform traditional painting into an art of color consultation and lifestyle enhancement.",
//       icon: "Rocket",
//       color: "primary"
//     },
//     {
//       year: "2019",
//       title: "Community Recognition",
//       description: "Completed our first major commercial project and received recognition from the local Chamber of Commerce for quality craftsmanship.",
//       icon: "Award",
//       color: "accent"
//     },
//     {
//       year: "2020",
//       title: "Digital Innovation",
//       description: "Launched our color consultation services and digital portfolio, helping clients visualize transformations before starting projects.",
//       icon: "Palette",
//       color: "brand-orange"
//     },
//     {
//       year: "2021",
//       title: "Team Expansion",
//       description: "Grew our team to include specialized color consultants and master craftsmen, enhancing our service capabilities.",
//       icon: "Users",
//       color: "primary"
//     },
//     {
//       year: "2022",
//       title: "Sustainability Focus",
//       description: "Introduced eco-friendly paint options and sustainable practices, becoming the region's first green-certified painting service.",
//       icon: "Leaf",
//       color: "accent"
//     },
//     {
//       year: "2023",
//       title: "Premium Services",
//       description: "Launched RS Colorwala Pro with advanced color psychology consultations and luxury finish specializations.",
//       icon: "Crown",
//       color: "warning"
//     },
//     {
//       year: "2024",
//       title: "Community Impact",
//       description: "Completed over 500 projects and launched our community beautification program, transforming local landmarks and public spaces.",
//       icon: "Heart",
//       color: "error"
//     }
//   ];

//   const getColorClasses = (color) => {
//     const colorMap = {
//       'primary': 'bg-primary text-white',
//       'accent': 'bg-accent text-white',
//       'brand-orange': 'bg-brand-orange text-white',
//       'warning': 'bg-warning text-white',
//       'error': 'bg-error text-white'
//     };
//     return colorMap?.[color] || 'bg-primary text-white';
//   };

//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
//             Our Journey Through Time
//           </h2>
//           <p className="text-lg text-text-secondary max-w-2xl mx-auto">
//             From a small local painting service to the region's premier color transformation specialists, 
//             discover the milestones that shaped RS Colorwala into who we are today.
//           </p>
//         </div>

//         <div className="relative">
//           {/* Timeline Line */}
//           <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-accent to-brand-orange hidden lg:block"></div>

//           <div className="space-y-12">
//             {timelineEvents?.map((event, index) => (
//               <div key={event?.year} className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
//                 {/* Content */}
//                 <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
//                   <div className="bg-white rounded-xl p-6 shadow-soft border border-border hover:shadow-premium transition-all duration-300">
//                     <div className="flex items-center space-x-4 mb-4">
//                       <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(event?.color)}`}>
//                         <Icon name={event?.icon} size={20} />
//                       </div>
//                       <div>
//                         <div className="text-2xl font-bold text-text-primary">{event?.year}</div>
//                         <div className="text-sm text-text-secondary">Milestone</div>
//                       </div>
//                     </div>
//                     <h3 className="text-xl font-semibold text-text-primary mb-3">{event?.title}</h3>
//                     <p className="text-text-secondary leading-relaxed">{event?.description}</p>
//                   </div>
//                 </div>

//                 {/* Timeline Dot */}
//                 <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full z-10"></div>

//                 {/* Mobile Timeline Dot */}
//                 <div className="lg:hidden absolute left-6 top-6 w-3 h-3 bg-primary rounded-full z-10"></div>
//               </div>
//             ))}
//           </div>

//           {/* Mobile Timeline Line */}
//           <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-brand-orange lg:hidden transform translate-x-1.5"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CompanyTimeline;