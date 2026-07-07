"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useBooking } from "@/hooks/useBooking";

interface Room {
  id: string;
  name: string;
  price: number;
  capacity: number;
  size: number;
  amenities: string[];
  images: string[];
  rating: number;
}

export default function RoomStep() {
  const { cart, setCart, nextStep, prevStep } = useBooking();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check-in ve check-out boşsa API çağrısı yapma
    if (!cart.checkIn || !cart.checkOut) return;

    setLoading(true);
    fetch(`/api/rooms?guests=${cart.guests}&check_in=${cart.checkIn}&check_out=${cart.checkOut}`)
      .then((r) => r.json())
      .then((data) => setRooms(data.rooms || []))
      .catch((error) => console.error("Error fetching rooms:", error))
      .finally(() => setLoading(false));
  }, [cart.guests, cart.checkIn, cart.checkOut]);

  return (
    <div>
      <h3 className="font-serif text-2xl font-bold text-navy-900 mb-2">Choose Your Suite</h3>
      <p className="text-gray-500 text-sm mb-6">
        {cart.checkIn} — {cart.checkOut} · {cart.guests} guests
      </p>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {rooms.map((room) => (
            <div
              key={room.id}
              className={`flex flex-col md:flex-row border rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer ${
                cart.room === room.id ? "ring-2 ring-gold-500 bg-gold-50/10" : ""
              }`}
              onClick={() => setCart({ ...cart, room: room.id })}
            >
              <div className="md:w-72 h-48 md:h-auto relative">
                <Image 
                  src={room.images[0] || '/placeholder.jpg'} 
                  alt={room.name} 
                  fill 
                  className="object-cover" 
                  sizes="(max-width: 768px) 100vw, 288px"
                />
                {cart.room === room.id && (
                  <div className="absolute top-4 right-4 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center shadow-md">
                    <i className="fas fa-check text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif text-xl font-bold text-navy-900">{room.name}</h4>
                    <span className="text-gold-600 font-bold text-xl">
                      ${room.price}
                      <span className="text-gray-400 text-sm font-normal">/night</span>
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">
                    {room.size} sq ft · Up to {room.capacity} guests · {room.rating} <i className="fas fa-star text-gold-400 text-xs" />
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((am) => (
                      <span key={am} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <button onClick={prevStep} className="px-6 py-3 border border-gray-200 rounded-lg font-medium hover:bg-gray-50 transition">
          Back
        </button>
        <button
          onClick={nextStep}
          disabled={!cart.room}
          className="px-8 py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition disabled:opacity-50"
        >
          Continue
        </button>
      </div>
    </div>
  );
}