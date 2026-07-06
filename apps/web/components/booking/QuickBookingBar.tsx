"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/hooks/useBooking";

export default function QuickBookingBar() {
  const router = useRouter();
  const { setCart } = useBooking();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSubmit = () => {
    setCart({ checkIn, checkOut, guests: parseInt(guests), room: null });
    router.push("/reserve");
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 3);

  return (
    <section className="relative -mt-16 z-20 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check In</label>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-lg border border-gray-200"
              defaultValue={tomorrow.toISOString().split("T")[0]}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check Out</label>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-lg border border-gray-200"
              defaultValue={dayAfter.toISOString().split("T")[0]}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-200"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5+ Guests</option>
            </select>
          </div>
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition"
          >
            Check Availability
          </button>
        </div>
      </div>
    </section>
  );
}