import React from "react";
import iphone from "../assets/iphone.png";
import macbook from "../assets/macbook.png";
import headphone from "../assets/headphone.png";
import samsung from "../assets/samsung.png";

const ProductCard = ({ name, price, img }) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 group">
    <div className="h-48 bg-gray-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
      <img
        src={img}
        alt={name}
        className="h-full w-full object-contain group-hover:scale-110 transition duration-300"
      />
    </div>
    <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
    <p className="text-emerald-600 font-bold mt-1">₦{price}</p>
    <button className="w-full mt-4 bg-gray-900 text-white py-2 rounded-lg hover:bg-amber-600 transition">
      Buy Now
    </button>
  </div>
);

const Products = () => {
  return (
    <section id="products" className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">New Arrivals</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <ProductCard name="iPhone 15 Pro" price="1,250,000" img={iphone} />
        <ProductCard name="MacBook Air M2" price="1,100,000" img={macbook} />
        <ProductCard name="Sony WH-1000XM5" price="350,000" img={headphone} />
        <ProductCard name="Samsung S24 Ultra" price="1,400,000" img={samsung} />
      </div>
    </section>
  );
};

export default Products;
