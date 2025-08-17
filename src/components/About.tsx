import React from 'react';
import { Shield, Clock, Award, Users } from 'lucide-react';
import { useFadeInOnScroll } from './useFadeInOnScroll';

const About = () => {
  const stats = [
    { icon: Users, number: '10+', label: 'Websites Delivered', description: 'Successfully launched for Malaysian businesses' },
    { icon: Clock, number: '10-15', label: 'Days Turnaround', description: 'Fast delivery without compromising quality' },
    { icon: Award, number: '98%', label: 'Satisfaction Rate', description: 'Customer-friendly support system' },
    { icon: Shield, number: '24/7', label: 'Support Available', description: 'We\'re here when you need us most' }
  ];

  const fadeInRef = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="about" className="relative py-20 px-6 bg-section-gradient">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#7C3AED] rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div ref={fadeInRef} className="fade-in relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-section-heading">
            Why Malaysian Businesses Choose Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] mx-auto rounded-full mb-8" />
          <p className="text-section-subheading max-w-3xl mx-auto">
            We understand the Malaysian market and create websites that resonate with local audiences while meeting international standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card-primary group relative text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-4xl font-poppins font-bold text-white mb-2">
                {stat.number}
              </div>
              
              <h3 className="text-xl font-poppins font-semibold text-white mb-3">
                {stat.label}
              </h3>
              
              <p className="text-[#E2E8F0] font-inter text-sm leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="card-primary max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-4">
              Ready to Transform Your Digital Presence?
            </h3>
            <p className="text-[#E2E8F0] font-inter mb-6 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
              Join our growing list of happy clients &
              let's create something amazing together.
            </p>
            <button 
              className="btn-primary"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Your Project Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;