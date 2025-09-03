import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 py-6">
      <div className="text-2xl font-bold text-black">
        Ta:
      </div>
      <nav className="flex space-x-18 mt-8">
        <a href="#" className="text-black hover:text-gray-800 font-medium">About Us</a>
        <p className="font-bold"> · </p>
        <a href="#" className="text-black hover:text-gray-800 font-medium">Campaign</a>
        <p className="font-bold"> · </p>
        <a href="#" className="text-black font-medium mr-30">Contact Us</a>
      </nav>
    </header>
  );
};

export default Header;