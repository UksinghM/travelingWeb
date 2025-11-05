'use client';

import React from 'react';

// Fixed your broken Paris image, you absolute disaster
const destinations = [
  {
    title: "Spain",
    description: "Flamenco, paella, and beaches that don't suck.",
    img: "https://tse1.mm.bing.net/th/id/OIP.XFmIzC5VoB6gvhrhGWN_xgHaE8?pid=Api&P=0&h=180"
  },
  {
    title: "USA",
    description: "Sushi, cherry blossoms, and robots that actually work.",
    img: "https://tse3.mm.bing.net/th/id/OIP.U9esjqLKe4IcUx1WvxHsWAHaEK?pid=Api&P=0&h=180"
  },
  {
    title: "Japan",
    description: "Freedom, burgers, and national debt.",
    img: "https://tse4.mm.bing.net/th/id/OIP.5puD5tRYpyD6FM8WegXsAwHaE7?pid=Api&P=0&h=180"
  },
  {
    title: "Paris",
    description: "Eiffel Tower, croissants, and rude waiters.",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // NOT YOUR USA CRAP
  }
];

// Your card component — copied because you said "NO CARD IMPORT"
const DestinationCard = ({ title, description, img }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white">
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-lg opacity-90">{description}</p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

// Full main page with your images + Colorlib hero
export default function TravelMainPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img 
          src="https://www.pixelstalk.net/wp-content/uploads/2016/08/Travel-Download-Free-Images-HD.jpg" 
          alt="Dream Vacation" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Wander. Discover. Live.
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Book your escape. Make memories.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-xl">
            Explore Now
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Featured Destinations
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
            From neon streets to golden sands — pick your poison.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((dest, i) => (
              <DestinationCard key={i} {...dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-gradient-to-r from-indigo-700 to-purple-800 py-12 text-white">
        <div className="text-center px-6">
          <h3 className="text-3xl font-bold mb-4">Ready to Travel?</h3>
          <p className="mb-6 opacity-90">Get exclusive deals in your inbox.</p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-2 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="you@example.com" 
              className="px-5 py-3 rounded-l-full w-full md:w-auto flex-1 text-gray-800"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-r-full w-full md:w-auto">
              Subscribe
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}