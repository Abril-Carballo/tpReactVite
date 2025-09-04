import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-16 pt-6 pb-0">
      <div className="text-2xl font-bold text-black ml-12">
        Ta:
      </div>
      <nav className="flex space-x-14 mt-8 ">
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