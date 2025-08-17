import { ArrowRight, CheckCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import mockupImg from '../assets/mockup.png';

const Hero = () => {
  const floatingBadgeRef1 = useRef(null);
  const floatingBadgeRef2 = useRef(null);
  const sparkleCanvasRef = useRef(null);

  // Floating badges animation
  useEffect(() => {
    const animate = (element) => {
      let y = 0;
      let dir = 1;
      const float = () => {
        y += dir * 0.3;
        if (y > 6 || y < -6) dir *= -1;
        if (element.current) {
          element.current.style.transform = `translateY(${y}px)`;
        }
        requestAnimationFrame(float);
      };
      float();
    };
    animate(floatingBadgeRef1);
    animate(floatingBadgeRef2);
  }, []);

  // Sparkle background animation
  useEffect(() => {
    const canvas = sparkleCanvasRef.current;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = canvas.parentElement.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const sparkles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * canvas.parentElement.offsetHeight,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.3 + 0.05,
    }));

    const animateSparkles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparkles.forEach((s) => {
        s.alpha += s.speed * (Math.random() > 0.5 ? 1 : -1);
        if (s.alpha > 1) s.alpha = 1;
        if (s.alpha < 0) s.alpha = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.5})`;
        ctx.fill();
      });
      requestAnimationFrame(animateSparkles);
    };

    animateSparkles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section className="relative pt-28 pb-20 px-6 overflow-hidden">
      {/* Sparkles Canvas */}
      <canvas
        ref={sparkleCanvasRef}
        className="absolute inset-0 -z-10 pointer-events-none"
      />

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0B0B28] via-[#15112F] to-[#0B0B28] animate-gradient-slow"></div>

      {/* Soft brand-colored lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl -z-5"></div>
      <div className="absolute -bottom-40 -right-32 w-[500px] h-[500px] bg-[#06B6D4]/15 rounded-full blur-3xl -z-5"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="relative z-10">
            <div className="backdrop-blur-lg bg-white bg-opacity-10 p-8 rounded-2xl shadow-xl border border-white border-opacity-20 hover:shadow-[0_0_40px_rgba(124,58,237,0.15)] transition-shadow duration-300">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                Professional Websites for{' '}
                <span className="bg-gradient-to-r from-[#94A3B8] to-[#94A3B8] bg-clip-text text-bold">
                  Malaysian Businesses
                </span>
              </h1>

              <p className="text-xl text-[#E2E8F0] mb-8 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                Get a stunning, mobile-friendly website that attracts customers and grows your business.
              </p>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  'Fast 7-day delivery',
                  'Mobile-responsive design',
                  'SEO optimized for Malaysia',
                  'WhatsApp integration included'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-[#E2E8F0] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
<div className="flex flex-col sm:flex-row gap-4">
  {/* Primary Button */}
  <button
    onClick={() => window.location.href = '/contact'}
    className="bg-gradient-to-r from-[#7C3AED] to-[#7C3AED] hover:scale-105 hover:shadow-[0_0_40px_rgba(6,182,212,0.35)] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
  >
    Get Your Website Now
    <ArrowRight className="w-5 h-5" />
  </button>

  {/* Secondary Button */}
  <button
    onClick={() => window.location.href = '/portfolio'}
    className="px-8 py-4 border-2 border-[#06B6D4] text-[#06B6D4] font-semibold rounded-full text-lg transition-all duration-300 hover:bg-[#06B6D4] hover:text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)]"
  >
    View Our Work
  </button>
</div>


              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-white border-opacity-20">
                <p className="text-sm text-[#CBD5E1] mb-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Trusted by Malaysian businesses:</p>
                <div className="flex flex-wrap gap-6 text-sm text-[#06B6D4] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                  <span>✓ Landscaping Services</span>
                  <span>✓ Cleaning Services</span>
                  <span>✓ AirCond Services</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative">
            <div className="bg-white bg-opacity-10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white border-opacity-20 hover:shadow-[0_0_40px_rgba(124,58,237,0.15)] transition-shadow duration-300">
              {/* Website Mockup */}
              <div className="bg-[#0B0B28]/50 rounded-lg overflow-hidden">
                <img
                  src={mockupImg}
                  alt="Website Mockup"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { color: '#06B6D4', text: 'Mobile responsive design' },
                  { color: '#06B6D4', text: 'SEO optimized for Google' },
                  { color: '#06B6D4', text: 'WhatsApp integration' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-[#E2E8F0] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Badges */}
            <div
              ref={floatingBadgeRef1}
              className="absolute -top-4 -right-4 bg-[#7C3AED] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg shadow-[rgba(124,58,237,0.35)] animate-glow"
            >
              Get a Free Preview
            </div>
            <div
              ref={floatingBadgeRef2}
              className="absolute -bottom-4 -left-4 bg-[#7C3AED] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg shadow-[rgba(124,58,237,0.35)]"
            >
              7-day delivery
            </div>
          </div>
        </div>
      </div>

      {/* Gradient animation keyframes */}
      <style jsx>{`
        @keyframes gradient-slow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-slow {
          background-size: 200% 200%;
          animation: gradient-slow 15s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
