import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-amber-50 border-t border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          <p className="text-black text-sm">
            Designed By Tamim Khan
          </p>
          <a 
            href="https://dribbble.com/Tamim_ui" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-black hover:text-emerald-600 text-sm transition-colors"
          >
            www.Dribbble.Com/Tamim_ui
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;