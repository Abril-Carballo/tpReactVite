import React, { useState } from 'react';

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "We're very happy that the challenge went well, and we're grateful that we have a partner in Charity Challenge whom we could trust to take the best possible care of our supporters.",
      name: "Mustafa Kamal",
      role: "Ceo, Trojan",
      image: "/src/imagenes/mustafa-kamal.jpg",
      rating: 5.0
    }
    // Puedes agregar más testimonios aquí
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const current = testimonials[currentTestimonial];

  return (
    <>
      <section className="py-24 px-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left Side - Image with Rating */}
          <div className="w-1/2 pr-16 relative">
            {/* Rating Badge */}
            <div 
              className="absolute -top-4 -left-4 z-20 px-4 py-2 rounded-lg text-white font-bold flex items-center"
              style={{ backgroundColor: '#00715D' }}
            >
              <span className="text-yellow-300 mr-1">★</span>
              {current.rating}
            </div>
            
            {/* Image with curved background */}
            <div className="relative">
              <div 
                className="w-96 h-96 rounded-full absolute -top-8 -left-8"
                style={{ backgroundColor: '#FDD65B' }}
              ></div>
              
              <div className="relative z-10 w-80 h-80 rounded-full overflow-hidden">
                <img 
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Testimonial Content */}
          <div className="w-1/2 pl-16">
            {/* Quote */}
            <div className="mb-12">
              <p className="text-gray-600 text-xl leading-relaxed mb-8">
                "{current.quote}"
              </p>
              
              {/* Author Info */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-black mb-1">
                  {current.name}
                </h3>
                <p className="text-gray-500 text-lg">
                  {current.role}
                </p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex space-x-4">
              <button 
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
              >
                <span className="text-gray-600 text-xl">‹</span>
              </button>
              
              <button 
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
              >
                <span className="text-gray-600 text-xl">›</span>
              </button>
            </div>
          </div>

        </div>
      </section>
      
      {/* Línea gris inferior */}
      <div className="flex justify-center py-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="w-4/5 h-1 bg-gray-400"></div>
      </div>
    </>
  );
};

export default TestimonialSection;