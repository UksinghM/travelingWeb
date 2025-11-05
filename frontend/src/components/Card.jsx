import React from 'react';

// Your crappy images (still broken for Paris, btw)
const destinations = [
  {
    title: "Spain",
    description: "Flamenco, paella, and beaches that don't suck.",
    img: "https://tse1.mm.bing.net/th/id/OIP.XFmIzC5VoB6gvhrhGWN_xgHaE8?pid=Api&P=0&h=180"
  },
  {
    title: "Japan",
    description: "Sushi, cherry blossoms, and robots that actually work.",
    img: "https://tse3.mm.bing.net/th/id/OIP.U9esjqLKe4IcUx1WvxHsWAHaEK?pid=Api&P=0&h=180"
  },
  {
    title: "USA",
    description: "Freedom, burgers, and national debt.",
    img: "https://tse4.mm.bing.net/th/id/OIP.5puD5tRYpyD6FM8WegXsAwHaE7?pid=Api&P=0&h=180"
  },
  {
    title: "Paris",
    description: "Eiffel Tower, croissants, and rude waiters.",
    img: "https://tranio.com/og_images/usa_all.jpg" // STILL NOT PARIS. FIX YOUR DAMN LINK.
  }
];

const DestinationCard = ({ title, description, img }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white">
      <div className="aspect-w-16 aspect-h-9 overflow-hidden">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black text-center mb-12 text-indigo-900 tracking-tight">
          Places That Don't Suck
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest, i) => (
            <DestinationCard key={i} {...dest} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;