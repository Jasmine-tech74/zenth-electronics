import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            ZENTH<span className="text-amber-500">.</span>
          </h3>
          <p className="text-sm">
            Providing the best tech solutions in Nigeria since 2020. Quality is
            our middle name.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Visit Us</h4>
          <p className="text-sm italic">
            Shop B24, Computer Village, Ikeja, Lagos.
          </p>
          <p className="mt-2 text-sm">Phone: +234 812 000 0000</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <span className="hover:text-amber-500 cursor-pointer">
              Instagram
            </span>
            <span className="hover:text-amber-500 cursor-pointer">
              Twitter (X)
            </span>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center border-t border-gray-800 pt-6 text-xs">
        © 2026 Zenth Electronics. Built for the Naija Hustle.
      </div>
    </footer>
  );
};

export default Footer;
