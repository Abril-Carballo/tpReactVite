import React from 'react';

const HeroSection = () => {
  return (
    <main className="flex items-center justify-between px-8 py-16">
      {/* Left Side - Text Content */}
      <div className="w-1/2 pr-16">
        <h1 className="text-6xl font-bold text-black leading-tight mb-8">
          Charity Is An<br />
          Act Of A Soft<br />
          Heart.
        </h1>
        
        <p className="text-black text-lg mb-8 leading-relaxed">
          What together we have. We are helping over 15,000 to 
          finding just like yourself create and sustain 
          successful online support.
        </p>

        {/* Button and Play Icon */}
        <div className="flex items-center space-x-8">
          <button className="text-white px-8 py-4 rounded font-semibold transition-colors" style={{ backgroundColor: '#00715D' }}>
            Donate Now
          </button>
          
          {/* Play Button with Circle Design */}
          <div className="relative">
            <div className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-colors" style={{ backgroundColor: '#FDD65B' }}>
            </div>
            {/* Dotted Circle Around Play Button */}
            <div className="absolute -inset-4 border-2 border-dotted border-black rounded-full"></div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex space-x-8 mt-16">
          <a href="#" className="text-black hover:text-gray-800 font-medium">Youtube</a>
          <a href="#" className="text-black hover:text-gray-800 font-medium">Facebook</a>
          <a href="#" className="text-black hover:text-gray-800 font-medium">Instagram</a>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-1/2">
        <img 
          src="img/papanene.png" 
          alt="Man helping a child" 
          className="w-full h-auto object-cover"
        />
      </div>
    </main>
  );
};

export default HeroSection;