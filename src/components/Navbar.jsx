import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Standard icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-gray-100 py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-emerald-700">
          ZENTH<span className="text-amber-500">.</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-emerald-600">
            Home
          </a>
          <a href="#products" className="hover:text-emerald-600">
            Gadgets
          </a>
          <a href="#reviews" className="hover:text-emerald-600">
            Reviews
          </a>
          <a href="#newsletter" className="hover:text-emerald-600">
            Newsletter
          </a>
          <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700">
            WhatsApp Us
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-200 p-6 flex flex-col space-y-4 shadow-xl animate-in slide-in-from-top">
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium"
          >
            Home
          </a>
          <a
            href="#products"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium"
          >
            Gadgets
          </a>
          <a
            href="#reviews"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium"
          >
            Reviews
          </a>
          <a
            href="#newsletter"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium"
          >
            Newsletter
          </a>
          <button className="bg-emerald-600 text-white py-3 rounded-xl font-bold">
            Chat on WhatsApp
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
