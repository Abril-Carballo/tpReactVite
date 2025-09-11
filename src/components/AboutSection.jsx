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
                  height: "450px",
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
            <div className="w-[700px] bg-white pt-10 flex flex-col relative -ml-20 z-0 pl-40 pr-8">
              <h1 className="text-6xl font-bold text-black leading-tight mb-4 font-fraunces">About Us</h1>
              <div className="w-17 h-0.5 bg-black mb-4"></div>
              <blockquote className="text-gray-700 text-l mb-8 leading-relaxed font-light font-poppins">
                 The legal definition of a charitable organization (and of <br /> charity) varies between countries and in some instances <br /> regions of the country. The regulation, the tax treatment, and the way in which charity law affects charitable organizations also vary.
              </blockquote>

              <div className="mb-8">
              <button 
                className="font-bold text-gray-800 text-lg underline font-poppins cursor-pointer"
                onClick={() => console.log("¡Clickeado!")}>
                Read More
              </button>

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
