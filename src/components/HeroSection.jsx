import React from 'react';


const HeroSection = () => {
  return (
    <main className="flex items-center justify-between px-8 py-16">
      {/* Left Side - Text Content */}
      <div className="w-1/2 pr-16 ml-20">
        <h1 className="text-7xl font-bold text-black leading-tight mb-8 font-fraunces">
          Charity Is An<br />
          Act Of A Soft<br />
          Heart.
        </h1>
        
        <p className="text-black text-lg mb-15 leading-relaxed">
          We've spent the last 5 years helping over 25,000000<br />
          teams just like yourself create and sustain<br />
          successful online support.
        </p>

        {/* Button and Play Icon */}
        <div className="flex items-center space-x-8">
          <button className="text-white px-9 py-5 rounded transition-colors flex items-center space-x-2" style={{ backgroundColor: '#00715D' }}>
            <span>Donate Now</span>
            
          </button>
          
          {/* Curved Arrow */}
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 100"
              className="w-30 h-15 text-black"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              {/* Cuatro ondas más fluidas y pegadas a la flecha */}
              <path d=" M0,60 Q40,-20 50,50 Q60,90 70,70 Q90,30 100,45 Q120,100 140,65" />
                      
              <path d="M140,65 L145,75 L155,60 L135,55 " fill="currentColor" />
            </svg>
          </div>
          
         {/* Play Button con círculo de texto */}
          <div className="relative flex items-center justify-center">
          
            {/* Botón amarillo */}
            <button 
              className="w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-200 transition-colors z-10"
              onClick={() => console.log('Play button clicked')} // <-- Evento agregado
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M8 5v14l11-7z" fill="#000" />
              </svg>
            </button>


            {/* Circular Text */}
            <div className="absolute -inset-9 rounded-full flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 120 120">
                <defs>
                    <path
                      id="circle-path"
                      d="M 60, 60 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                      fill="none"
                      stroke="none"
                    />
                </defs>
                  <text
                    className="text-xs font-medium fill-gray-600 text-center"
                    style={{ fontSize: '14px', letterSpacing: '3px', }}
                    >
                    <textPath href="#circle-path" startOffset="0%">
                      Learn about us  Watch this video  
                    </textPath>
                  </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex space-x-13 mt-16">
          <a href="#" className="text-black hover:text-gray-800 font-medium">Youtube</a>
          <span className="text-gray-400">•</span>
          <a href="#" className="text-black hover:text-gray-800 font-medium">Facebook</a>
          <span className="text-gray-400">•</span>
          <a href="#" className="text-black hover:text-gray-800 font-medium">Instagram</a>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-5/12 mr-48 pl-0">
        <img 
          src="img/papanene.png" 
          alt="Man helping a child" 
          className=" h-auto object-cover"
        />
      </div>
    </main>
  );
};

export default HeroSection;