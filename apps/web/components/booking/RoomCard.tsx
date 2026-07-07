"use client";

import { useRouter } from "next/navigation";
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
  reviewCount: number;
  available: boolean;
}

export default function RoomCard({ room }: { room: Room }) {
  const router = useRouter();
  const { setCart, cart } = useBooking();

  const handleBook = () => {
    setCart({ ...cart, room: room.id });
    router.push("/reserve");
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group">
      <div className="relative h-64 overflow-hidden">
        {/* Next.js Image bileşeni kullanıldı */}
        <Image
          src={room.images[0] || "/placeholder.jpg"}
          alt={room.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold flex items-center">
          <span className={`w-2 h-2 rounded-full mr-2 ${room.available ? "bg-green-500" : "bg-red-500"}`} />
          {room.available ? "Available" : "Fully Booked"}
        </div>
        <div className="absolute top-4 right-4 bg-navy-900/90 text-white px-3 py-1 rounded-full text-xs font-bold">
          <i className="fas fa-star text-gold-400 mr-1" />
          {room.rating}
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-xl font-bold text-navy-900">{room.name}</h3>
          <span className="text-gold-600 font-bold text-lg">
            ${room.price}
            <span className="text-gray-400 text-sm font-normal">/night</span>
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          {room.size} sq ft · Up to {room.capacity} guests
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {room.amenities.slice(0, 3).map((am) => (
            <span key={am} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              {am}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">+{room.amenities.length - 3} more</span>
          )}
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleBook}
            className="flex-1 py-2 bg-navy-900 text-white rounded-lg text-sm font-medium hover:bg-navy-800 transition"
          >
            Book This Suite
          </button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}