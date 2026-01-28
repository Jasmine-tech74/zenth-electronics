import React from "react";
import mockup from "../assets/mockup.png"; // Adjust path as needed

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-32 pb-16 px-6 md:px-12 bg-gray-50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center">
        {/* Left Side: Text Content */}
        <div className="md:w-1/2 mb-10 md:mb-0 text-left">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
            Verified Authentic Tech
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-4 leading-tight">
            Premium Gadgets,{" "}
            <span className="text-emerald-600">Swiftly Delivered.</span>
          </h1>
          <p className="text-gray-600 mt-6 text-lg leading-relaxed max-w-md">
            No "Refurbished" surprises. Get brand new iPhones, Laptops, and
            Original Accessories with 12-month warranties.{" "}
            <b>Dispatched within 24 hours.</b>
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-emerald-700 transition transform hover:-translate-y-1">
              Browse Inventory
            </button>
            <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
              <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Pick-up in Ikeja</span>
            </div>
          </div>
        </div>

        {/* Right Side: Your Mockup Image */}
        <div className="md:w-1/2 flex justify-center relative">
          {/* Subtle background glow to make the mockup stand out */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>

          <img
            src={mockup}
            alt="Latest Gadgets Mockup"
            className="relative w-full max-w-md h-auto drop-shadow-2xl transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
