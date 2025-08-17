import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useFadeInOnScroll } from './useFadeInOnScroll';

const Portfolio = () => {
  const projects = [
    {
      title: 'Riddhi Boutique',
      category: 'Boutique Website',
      description: 'Modern website with WhatsApp integrated orders and gallery-style pop view images.',
      image: 'https://i.postimg.cc/SRj6bHGM/image.png',
      link: 'https://www.riddhiboutique.store/',
      features: ['Pop up view style', 'WhatsApp-Integrated', 'Social Media Quick Links'],
      gradient: 'from-[#FF2E92] to-[#640043]'
    },
    {
      title: 'FCS Clothing',
      category: 'Custom Jersey Store',
      description: 'A jersey store featuring custom designs, easy ordering, and a sleek interface.',
      image: 'https://i.postimg.cc/jdPXqYbH/image.png',
      link: 'https://fcs-clothing.vercel.app/',
      features: ['Mobile-Optimized Design', 'Appealing Animations', 'Google Form Integration'],
      gradient: 'from-[#0B0B45] to-[#2B0040]'
    },
    {
      title: 'Hygiena Expert',
      category: 'Cleaning Service Website',
      description: 'Professional cleaning service website with WhatsApp-integrated form, service showcase, and quick contact options.',
      image: 'https://i.postimg.cc/76h9qCHh/image.png',
      link: 'https://hygiena-expert.vercel.app/',
      features: ['Online Booking Form', 'Service Packages Showcase', 'WhatsApp Contact Integration'],
      gradient: 'from-[#2B0040] to-[#640043]'
    }
  ];

  const fadeInRef = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="portfolio" className="relative py-20 px-6 bg-section-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-[#7C3AED]/5 to-[#06B6D4]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-gradient-to-r from-[#0B0B28]/5 to-[#15112F]/5 rounded-full blur-3xl" />
      </div>

      <div ref={fadeInRef} className="fade-in relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-section-heading">
            Our Portfolio
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] mx-auto rounded-full mb-8" />
          <p className="text-section-subheading max-w-3xl mx-auto">
            Discover how we've helped Malaysian businesses achieve digital success
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-primary group relative overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B28] via-transparent to-transparent opacity-60 pointer-events-none" />
                {/* Floating Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-sm font-poppins font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-poppins font-bold text-white mb-2 group-hover:text-[#7C3AED] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[#E2E8F0] font-inter mb-4 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                  {project.description}
                </p>
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 text-xs font-inter text-[#CBD5E1] bg-white/10 rounded-full border border-white/15 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                {/* Visit Site Button */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative px-6 py-3 bg-gradient-to-r from-[#0B0B45] to-[#2B0040] rounded-full font-poppins font-semibold text-white text-sm shadow-lg hover:shadow-[#0B0B45]/50 hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Visit Site
                      <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
