import React from 'react';
import { Monitor, Smartphone, Search, ShoppingCart, Zap, BarChart, Pen, Magnet } from 'lucide-react';
import { useFadeInOnScroll } from './useFadeInOnScroll';

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: 'Website Design',
      description: 'Custom websites that reflect your brand and convert visitors into customers',
      features: ['Responsive Design', 'Modern UI/UX', 'Brand Integration']
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimization',
      description: 'Ensure perfect performance across all devices and screen sizes',
      features: ['Mobile-First', 'Touch Optimized', 'Fast Loading']
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Get found on Google with our proven SEO strategies',
      features: ['Keyword Research', 'On-Page SEO', 'Local SEO']
    },
    // Copywriting card
    {
      icon: Pen,
      title: 'Copywriting',
      description: 'Compelling copy that speaks directly to your target audience and drives action',
      features: ['Website Copy', 'Sales Pages', 'Converting CTA']
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Lightning-fast websites that keep visitors engaged',
      features: ['Speed Optimization', 'CDN Integration', 'Caching']
    },
    // Lead Generation card
    {
      icon: Magnet,
      title: 'Lead Generation',
      description: 'Capture and convert visitors into customers with integrated forms',
      features: ['Contact Forms Integration', 'Interactive Form', 'Typeform / Whatsapp']
    }
  ];

  const fadeInRef = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="services" className="relative py-20 px-6 bg-section-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#7C3AED]/10 to-[#0B0B28]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-[#06B6D4]/10 to-[#15112F]/10 rounded-full blur-3xl" />
      </div>

      <div ref={fadeInRef} className="fade-in relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-section-heading">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] mx-auto rounded-full mb-8" />
          <p className="text-section-subheading max-w-3xl mx-auto">
            Comprehensive web solutions tailored for Malaysian businesses to succeed online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-primary group cursor-pointer"
            >
              {/* Icon */}
              <div className="w-16 h-16 mb-6 bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-poppins font-bold text-white mb-4 group-hover:text-[#7C3AED] transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[#E2E8F0] font-inter mb-6 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-[#CBD5E1] font-inter drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                      <div className="w-2 h-2 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            className="btn-primary"
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;