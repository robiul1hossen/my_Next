"use client";
import React from "react";

const Banner = () => {
  return (
    <>
      <section className="relative bg-rose-50 mb-20 mt-10">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600&auto=format&fit=crop')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/70" />

        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-rose-900">
            Fresh Flowers Delivered Daily
          </h1>

          <p className="text-lg md:text-xl text-rose-800 mt-4">
            Beautiful bouquets curated with love. Perfect for every occasion.
          </p>

          <button className="mt-8 px-8 py-3 bg-rose-600 text-white rounded-full text-lg font-semibold hover:bg-rose-700 transition-all">
            Shop Now
          </button>
        </div>
      </section>
    </>
  );
};

export default Banner;
