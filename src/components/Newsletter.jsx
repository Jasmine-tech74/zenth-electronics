import React from "react";

const Newsletter = () => {
  return (
    <section id="newsletter" className="py-20 px-6 bg-amber-50">
      <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[2rem] shadow-xl text-center border-2 border-amber-200">
        <h2 className="text-3xl font-extrabold text-gray-900">
          Don't Miss the Next{" "}
          <span className="text-emerald-600">Price Drop.</span>
        </h2>
        <p className="text-gray-600 mt-4 text-lg">
          Join our "Inner Circle" to get weekend flash deals and coupon codes
          before they hit Instagram.
        </p>
        <form className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-4 rounded-xl border border-gray-200 w-full md:w-80 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button className="bg-emerald-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg">
            Notify Me
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-4 italic">
          No spam, just pure tech deals. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
