"use client";

import { useState, useEffect } from "react";
import RoomCard from "@/components/booking/RoomCard";
import AvailabilityCalendar from "@/components/booking/AvailabilityCalendar";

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

export default function SuitesPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [filterType, setFilterType] = useState("all");
  const [filterGuests, setFilterGuests] = useState("all");
  const [filterPrice, setFilterPrice] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/rooms")
      .then((r) => r.json())
      .then((data) => {
        setRooms(data.rooms);
        setLoading(false);
      });
  }, []);

  const filtered = rooms.filter((r) => {
    if (filterType !== "all" && r.type !== filterType) return false;
    if (filterGuests !== "all" && r.capacity < parseInt(filterGuests)) return false;
    if (filterPrice !== "all") {
      if (filterPrice === "low" && r.price >= 500) return false;
      if (filterPrice === "mid" && (r.price < 500 || r.price > 1000)) return false;
      if (filterPrice === "high" && r.price <= 1000) return false;
    }
    return true;
  });

  return (
    <main className="fade-in">
      <section className="bg-navy-900 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="font-serif text-5xl font-bold mb-4">Our Suites</h1>
          <p className="text-gray-300 text-lg">Discover the perfect accommodation for your stay</p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              <select
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Room Types</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suite</option>
                <option value="presidential">Presidential</option>
              </select>
              <select
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                value={filterGuests}
                onChange={(e) => setFilterGuests(e.target.value)}
              >
                <option value="all">Any Guests</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests</option>
              </select>
              <select
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                value={filterPrice}
                onChange={(e) => setFilterPrice(e.target.value)}
              >
                <option value="all">Any Price</option>
                <option value="low">Under $500</option>
                <option value="mid">$500 – $1,000</option>
                <option value="high">$1,000+</option>
              </select>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span>Available</span>
              <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block ml-3" />
              <span>Limited</span>
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block ml-3" />
              <span>Booked</span>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          )}

          <div className="mt-16 bg-white rounded-2xl shadow-sm p-8">
            <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6">Availability Calendar</h3>
            <AvailabilityCalendar />
          </div>
        </div>
      </section>
    </main>
  );
}