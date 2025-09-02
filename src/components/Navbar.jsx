import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-12">
      {/* Logo a la izquierda */}
      <div className="text-2xl font-bold text-green-900">Ta.</div>

      {/* Links a la derecha */}
      <ul className="flex space-x-10 text-yellow-900 font-medium">
        <li>
          <a href="#about">About Us</a>
        </li>
        <li>
          <a href="#campaign">Campaign</a>
        </li>
        <li>
          <a href="#contact">Contact Us</a>
        </li>
      </ul>
    </nav>
  );
};

export { Navbar };
