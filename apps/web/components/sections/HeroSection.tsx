"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920"
          alt="Grand Hotel"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 bg-navy-900/50" />
      </div>
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <p className="text-gold-300 tracking-[0.3em] uppercase text-sm mb-4 font-medium">Welcome to Grand Hotel</p>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">Where Luxury Meets Timeless Elegance</h1>
        <p className="text-xl text-gray-200 mb-10 font-light">Experience world-class hospitality in the heart of Manhattan</p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            href="/reserve"
            className="px-8 py-4 bg-gold-500 text-navy-900 rounded-lg font-semibold hover:bg-gold-400 transition transform hover:scale-105 shadow-lg"
          >
            Book Now
          </Link>
          <Link
            href="/suites"
            className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
          >
            Explore Suites
          </Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <i className="fas fa-chevron-down text-2xl" />
      </div>
    </section>
  );
}