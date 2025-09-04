import React from 'react';
import '@fontsource/playfair-display/700.css'; // Bold

const HeroSection = () => {
  return (
    <main className="flex items-center justify-between px-8 py-16">
      {/* Left Side - Text Content */}
      <div className="w-1/2 pr-16 ml-20">
        <h1 className="text-8xl font-bold text-black leading-tight mb-8" style={{ fontFamily: 'Abril Fatface, serif' }}>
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
          <button className="text-white px-9 py-5 rounded transition-colors" style={{ backgroundColor: '#00715D' }}>
            Donate Now
          </button>
          
          {/* Decorative wavy line */}
          <div className="flex items-center">
            <svg width="80" height="20" viewBox="0 0 80 20" className="mx-4">
              <path 
                d="M 0 10 Q 10 0 20 10 T 40 10 T 60 10 T 80 10" 
                stroke="#999" 
                strokeWidth="2" 
                fill="none"
                strokeDasharray="2,2"
              />
            </svg>
          </div>
          
          <div className="relative">
          {/* Main Play Button - Center */}
            <div className="w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-200 transition-colors z-10">
            {/* Play Icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M8 5v14l11-7z" fill="#000" />
              </svg>
            </div>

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
                  className="text-xs font-medium fill-gray-600 uppercase"
                  style={{ fontSize: '10px', letterSpacing: '3px', }}
                  >
                  <textPath href="#circle-path" startOffset="0%">
                    Learn about us  Watch this video  Learn about us 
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