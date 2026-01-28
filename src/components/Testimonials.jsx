import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Chidi from Lekki",
      text: "Ordered a MacBook at 10am, got it by 3pm. Genuine stuff!",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Amina, Abuja",
      text: "The warranty process is real. They fixed my screen in 2 days. Highly recommend.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Tunde, PH City",
      text: "Best prices for iPhones in the country. No cap.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-emerald-900 text-white px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-emerald-800 p-8 rounded-2xl border border-emerald-700"
            >
              <div className="text-amber-400 mb-4">{r.rating}</div>
              <p className="italic mb-6 text-emerald-100">"{r.text}"</p>
              <p className="font-bold text-amber-500">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
