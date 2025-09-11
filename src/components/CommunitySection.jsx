import React from 'react';

const CommunitySection = () => {
  return (
    <div className="bg-50 py-16 px-6" style={{ backgroundColor: '#F9F5E8' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-7xl font-bold text-gray-800 leading-tight mb-2 font-fraunces">
            Support Your<br />
            Community
          </h2>
          {/* Small line under title */}
          <div className="w-17 h-0.5 bg-black mb-6"></div>
            <p className="text-black  text-base leading-relaxed font-poppins">
              The legal definition of a charitable organization (and of charity) varies between countries and in <br />charity law affects charitable organizations also vary.
            </p>
          </div>

        {/* Layout: Covid and Food Bank side by side on left, Safe Water on right */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start font-fraunces">
            {/* Covid-19 Card */}
            <div className="bg-white shadow-sm overflow-hidden">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="./img/covid.jpg" 
                  alt="Covid-19" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">Covid - 19</h3>
              </div>
            </div>

            {/* Food Bank Card */}
            <div className="bg-white shadow-sm overflow-hidden">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="./img/food_bank.jpg" 
                  alt="Food Bank" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">Food Bank</h3>
              </div>
            </div>

            {/* Safe Water Card - positioned higher and to the right */}
            <div className="bg-white shadow-sm overflow-hidden -mt-70">
              <div className="h-100 relative overflow-hidden">
                <img 
                  src="./img/botella.jpg" 
                  alt="Safe Water" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Safe Water</h3>
              </div>
            </div>
          </div>
          
          {/* Button positioned absolutely below the third column */}
          <div className="absolute right-30 lg:w-1/3">
            <div className="text-right font-poppins">
              <button className="underline text-sm hover:text-gray-800 font-bold">
                View All Campaign
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;