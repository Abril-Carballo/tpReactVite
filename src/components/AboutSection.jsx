import React from 'react';

const AboutSection = () => {
  return (
    <>
      {/* Línea gris superior */}
      <div className="flex justify-center py-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="w-4/5 h-0.5 bg-gray-300"></div>
      </div>
      
      <section className="py-16 px-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left Side - Image */}
          <div className="w-1/2 pr-16">
            <div className="relative overflow-hidden" style={{
              borderRadius: '50% 50% 0 0',
              aspectRatio: '1/1',
              width: '400px',
              height: '400px'
            }}>
              <img 
                src="./img/chicos.png"
                alt="Two volunteers smiling" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="w-1/2 pl-16">
            <h2 className="text-6xl font-bold text-black mb-8">
              About Us
            </h2>
            
            {/* Decorative line */}
            <div className="w-16 h-0.5 bg-gray-300 mb-12"></div>
            
            <p className="text-gray-600 text-lg mb-12 leading-relaxed">
            The legal definition of a charitable organization (and of <br />
            charity) varies between countries and in some instances<br />
            regions of the country. The regulation, the tax treatment, and <br />
            the way in which charity law affects charitable organizations <br />
            also vary.
            </p>


            <button className="text-black font-medium border-b-2 border-black hover:text-gray-700 transition-colors">
              Read More
            </button>
          </div>
        </div>
      </section>
      
      {/* Línea gris inferior */}
      <div className="flex justify-center py-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="w-4/5 h-0.5 bg-gray-300"></div>
      </div>
    </>
  );
};

export default AboutSection;