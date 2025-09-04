import React from 'react';

const CommunitySection = () => {
  return (
    <div className="bg-50 py-16 px-6" style={{ backgroundColor: '#F9F5E8' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-6xl font-bold text-gray-800 leading-tight mb-2">
            Support Your<br />
            Community
          </h2>
          {/* Small line under title */}
          <div className="w-16 h-1 bg-black mb-6"></div>
          <p className="text-gray-600 max-w-lg text-base leading-relaxed">
            The legal definition of a charitable organization (and of charity) varies between countries and in charity law affects charitable organizations also vary.
          </p>
        </div>

        {/* Layout: Covid and Food Bank side by side on left, Safe Water on right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Covid-19 Card */}
          <div className="bg-white shadow-sm overflow-hidden">
            <div className="h-48 bg-purple-200 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-32 bg-blue-400 mx-2"></div>
                <div className="w-12 h-24 bg-blue-500 mx-1"></div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">Covid - 19</h3>
            </div>
          </div>

          {/* Food Bank Card */}
          <div className="bg-white shadow-sm overflow-hidden">
            <div className="h-48 bg-gray-300 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-16 bg-orange-200 mr-2"></div>
                <div className="w-8 h-12 bg-green-600"></div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">Food Bank</h3>
            </div>
          </div>

          {/* Safe Water Card - positioned higher and to the right */}
          <div className="bg-white shadow-sm overflow-hidden -mt-12">
            <div className="h-64 bg-orange-200 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-32 bg-orange-400 transform rotate-12"></div>
              </div>
            </div>
            <div className="p-6 relative">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Safe Water</h3>
              <button className="text-gray-600 underline text-sm hover:text-gray-800">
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