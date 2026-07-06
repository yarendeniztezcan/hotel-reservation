"use client";

export default function HeroSection() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920"
          className="w-full h-full object-cover"
          alt="Grand Hotel"
        />
        <div className="absolute inset-0 bg-navy-900/50" />
      </div>
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <p className="text-gold-300 tracking-[0.3em] uppercase text-sm mb-4 font-medium">Welcome to Grand Hotel</p>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">Where Luxury Meets Timeless Elegance</h1>
        <p className="text-xl text-gray-200 mb-10 font-light">Experience world-class hospitality in the heart of Manhattan</p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href="/reserve"
            className="px-8 py-4 bg-gold-500 text-navy-900 rounded-lg font-semibold hover:bg-gold-400 transition transform hover:scale-105 shadow-lg"
          >
            Book Now
          </a>
          <a
            href="/suites"
            className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
          >
            Explore Suites
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <i className="fas fa-chevron-down text-2xl" />
      </div>
    </section>
  );
}