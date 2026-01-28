import React from "react";

const Features = () => {
  const features = [
    { title: "Lagos Delivery", desc: "Within 6 hours of order", icon: "🚚" },
    { title: "Official Warranty", desc: "12-24 months coverage", icon: "🛡️" },
    { title: "Best Prices", desc: "Direct from manufacturers", icon: "💰" },
  ];

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-md transition"
          >
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold text-gray-800">{f.title}</h3>
            <p className="text-gray-500 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
