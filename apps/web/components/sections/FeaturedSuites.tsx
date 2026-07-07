"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RoomCard from "@/components/booking/RoomCard";

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  capacity: number;
  size: number;
  amenities: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
}

export default function FeaturedSuites() {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    fetch("/api/rooms?limit=3")
      .then((r) => r.json())
      .then((data) => setRooms(data.rooms || []))
      .catch((err) => console.error("Featured suites fetch error:", err));
  }, []);

  return (
    <section className="py-20 bg-navy-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-600 tracking-widest uppercase text-sm font-semibold mb-3">Accommodations</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900">Featured Suites</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        <div className="text-center mt-12">
          {/* <a> etiketi <Link> ile değiştirildi */}
          <Link
            href="/suites"
            className="px-8 py-3 border-2 border-navy-900 text-navy-900 rounded-lg font-semibold hover:bg-navy-900 hover:text-white transition inline-block"
          >
            View All Suites
          </Link>
        </div>
      </div>
    </section>
  );
}