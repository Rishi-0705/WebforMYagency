import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Magesh Kumar',
      business: 'Riddhi Boutique, KL',
      content: 'The website design delivered by WebforMY is very nice! I love it. Would definitely recommend to others who need a professional website for their Malaysian business.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Farah Abdullah',
      business: 'HomeStyle Services, Selangor',
      content: 'We finally have an online presence! WebforMY made the process smooth and easy to understand. Highly recommended for small Malaysian businesses!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Jason Lim',
      business: 'AutoFix Workshop, Penang',
      content: 'I didn\'t know we needed a website until WebforMY showed us what\'s possible. Now customers are finding us online. Fantastic job for our Malaysian workshop!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  return (
    <section className="py-20 px-6 bg-section-gradient">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-section-heading">
            What Malaysian Business Owners Say
          </h2>
          <p className="text-section-subheading max-w-2xl mx-auto">
            Real testimonials from Malaysian businesses who've grown online with WebforMY
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-primary"
            >
              <div className="flex items-center justify-center mb-6">
                <Quote className="w-8 h-8 text-[#06B6D4]" />
              </div>

              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#7C3AED] fill-current" />
                ))}
              </div>

              <blockquote className="text-[#E2E8F0] mb-6 italic leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-[#CBD5E1] text-sm drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                    {testimonial.business}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;