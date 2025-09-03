import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 py-6">
      <div className="text-2xl font-bold text-black">
        Ta:
      </div>
      <nav className="flex space-x-8">
        <a href="#" className="text-black hover:text-gray-800 font-medium">About Us</a>
        <a href="#" className="text-black hover:text-gray-800 font-medium">Campaign</a>
        <a href="#" className="text-black hover:text-gray-800 font-medium">Contact Us</a>
      </nav>
    </header>
  );
};

export default Header;