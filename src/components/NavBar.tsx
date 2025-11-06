import React, { useState } from "react";
import Button from "./Button";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
   <nav className="absolute top-6 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[80%]
bg-[#0E0E52]/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg
z-50 px-6 py-3 flex items-center justify-between text-white">

      {/* Logo */}
      <div className="text-2xl font-extrabold tracking-wide">VISTA</div>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 font-medium">
        <li className="hover:text-[#0E0E52] cursor-pointer transition">Home</li>
        <li className="hover:text-[#0E0E52] cursor-pointer transition">About Us</li>
        <li className="hover:text-[#0E0E52] cursor-pointer transition">Destinations</li>
        <li className="hover:text-[#0E0E52] cursor-pointer transition">Packages</li>
        <li className="hover:text-[#0E0E52] cursor-pointer transition">Contact</li>
      </ul>

      {/* Button */}
      <div className="hidden md:block">
        <Button
          label="Sign Up"
          className="bg-[#0E0E52] text-white hover:bg-[#1B1B7A]"
        />
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-3 bg-transparent backdrop-blur-lg rounded-xl border border-white/20 p-4 flex flex-col items-center gap-4 text-white font-medium">
          <li className="hover:text-[#0E0E52] cursor-pointer">Home</li>
          <li className="hover:text-[#0E0E52] cursor-pointer">About Us</li>
          <li className="hover:text-[#0E0E52] cursor-pointer">Destinations</li>
          <li className="hover:text-[#0E0E52] cursor-pointer">Packages</li>
          <li className="hover:text-[#0E0E52] cursor-pointer">Contact</li>
          <Button
            label="Sign Up"
            className="w-full bg-[#0E0E52] text-white hover:bg-[#1B1B7A]"
          />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
