import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 px-6 bg-section-gradient">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-section-heading">
          Ready to Grow Your Malaysian Business Online?
        </h2>
        <p className="text-section-subheading mb-8 max-w-2xl mx-auto">
          Join hundreds of Malaysian businesses who trust WebforMY for their online presence. 
          Get your professional website starting from RM147/month.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            onClick={() => window.location.href = '/contact'}
            className="btn-primary"
          >
            Book Free Consultation
            <ArrowRight className="w-5 h-5" />
          </button>
          <a
  href="https://wa.me/60125545562"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-4 border-2 border-[#0E9BA3] text-[#0] font-semibold rounded-full text-lg transition-all duration-300 hover:bg-[#0E9BA3] hover:text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(14,155,163,0.35)] flex items-center justify-center gap-2"
>
  WhatsApp Us Now
  <Phone className="w-5 h-5" />
</a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-[#CBD5E1] text-sm drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
          <span>✓ No setup fees</span>
          <span>✓ 7-day delivery</span>
          <span>✓ Money-back guarantee</span>
          <span>✓ Malaysian support team</span>
        </div>
      </div>
    </section>
  );
};

export default CTA;