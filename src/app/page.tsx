'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600 mb-4">
          Welcome to GlowRing Lights 💡
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Premium ring lights for content creators, photographers, and professionals.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At GlowRing Lights, we provide high-quality LED ring lights designed to enhance your photos, videos, and livestreams. Whether you're a beauty influencer, YouTuber, or online tutor — our lighting solutions help you shine brighter every time.
        </p>
      </section>

      {/* Featured Products */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-pink-500 mb-8">
          Our Best-Selling Ring Lights
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">GlowRing Mini</h3>
            <p className="text-gray-700 text-sm">
              Compact and portable, perfect for travel vlogs and mobile streaming.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">GlowRing Pro 18"</h3>
            <p className="text-gray-700 text-sm">
              18-inch adjustable brightness ring light with tripod and remote control.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">GlowRing RGB</h3>
            <p className="text-gray-700 text-sm">
              RGB ring light with color effects, ideal for gaming and creative setups.
            </p>
          </div>
        </div>
      </section>

      {/* About Company Section */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-pink-600">
          About GlowRing Lights
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Founded in 2020, GlowRing Lights is dedicated to empowering creators with professional-grade lighting at affordable prices. We focus on quality, innovation, and customer satisfaction. Our mission is to help every creator shine — whether in the studio, at home, or on the go.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
