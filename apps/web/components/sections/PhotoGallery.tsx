"use client";

import { useState } from "react";

const images = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200", caption: "Grand Lobby" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200", caption: "Presidential Suite" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200", caption: "Infinity Pool" },
  { src: "https://images.unsplash.com/photo-1540555700478-4be35f784ce1?w=1200", caption: "Rooftop Restaurant" },
  { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200", caption: "Luxury Spa" },
  { src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200", caption: "Executive Suite" },
];

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-600 tracking-widest uppercase text-sm font-semibold mb-3">Visual Journey</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900">Photo Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                className={`w-full h-full object-cover transition duration-500 group-hover:scale-105 ${i === 0 ? "h-96 md:h-full" : "h-48"}`}
                alt={img.caption}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-end p-4">
                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition translate-y-4 group-hover:translate-y-0">
                  {img.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <button className="inline-flex items-center px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition">
            <i className="fas fa-vr-cardboard mr-2" />
            Take Virtual Tour
          </button>
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl">✕</button>
          <button
            className="absolute left-4 text-white/70 hover:text-white text-3xl"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + images.length) % images.length);
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-4 text-white/70 hover:text-white text-3xl"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % images.length);
            }}
          >
            ›
          </button>
          <img src={images[lightbox].src} className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg" alt="" />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 text-sm">{images[lightbox].caption}</div>
        </div>
      )}
    </section>
  );
}