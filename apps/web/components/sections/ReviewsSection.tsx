"use client";

import { useEffect, useState } from "react";
import StarRating from "@/components/reviews/StarRating";

interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch("/api/reviews?limit=3")
      .then((r) => r.json())
      .then((data) => setReviews(data.reviews || []));
  }, []);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-600 tracking-widest uppercase text-sm font-semibold mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900">Reviews</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-navy-900 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {r.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">{r.user}</h4>
                  <p className="text-gray-400 text-xs">{r.date}</p>
                </div>
              </div>
              <StarRating rating={r.rating} />
              <p className="text-gray-600 text-sm leading-relaxed mt-3">"{r.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}