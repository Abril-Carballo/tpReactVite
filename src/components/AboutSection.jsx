import React from 'react';

const AboutSection = () => {
  return (
    <>
      {/* Línea gris superior */}
      <div className="flex justify-center py-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="w-4/5 h-0.5 bg-gray-300"></div>
      </div>
      
      <section className="py-16 px-8" style={{ backgroundColor: '#F9F5E8' }}>
        <div className="max-w-7xl mx-auto">
          
          {/* Contenedor principal: imagen + rectángulo */}
          <div className="flex items-end justify-center gap-0 relative">
            
            {/* Imagen semicircular */}
            <div className="w-[400px] relative z-10">
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: "50% 50% 0 0",  // semicircular
                  width: "100%",
                  height: "400px",
                }}
              >
                <img
                  src="./img/chicos.png"
                  alt="Two volunteers smiling"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Texto */}
            <div className="w-[600px] bg-white p-10 flex flex-col justify-between relative -ml-20 z-0 pl-28">

              <blockquote className="text-gray-700 text-xl mb-8 leading-relaxed font-light">
                "The legal definition of a charitable organization (and of charity) varies between countries and in some instances regions of the country. The regulation, the tax treatment, and the way in which charity law affects charitable organizations also vary."
              </blockquote>

              <div className="mb-8">
                <h3 className="font-bold text-gray-800 text-xl mb-1">Our Team</h3>
                <p className="text-gray-500 text-sm">Charity Organization</p>
              </div>
            </div>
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
