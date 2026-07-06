"use client";

import { useBooking } from "@/hooks/useBooking";

export default function DateStep() {
  const { cart, setCart, nextStep } = useBooking();

  return (
    <div>
      <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6">Select Your Dates</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-lg border border-gray-200"
            value={cart.checkIn || ""}
            onChange={(e) => setCart({ ...cart, checkIn: e.target.value })}
          />
          <div className="mt-6 p-4 bg-gold-50 rounded-lg">
            <p className="text-sm text-gold-800 font-medium">Best Price Guarantee</p>
            <p className="text-xs text-gold-600 mt-1">Found a lower rate? We'll match it and give you 10% off.</p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-lg border border-gray-200"
            value={cart.checkOut || ""}
            onChange={(e) => setCart({ ...cart, checkOut: e.target.value })}
          />
          <div className="mt-6 p-4 bg-navy-50 rounded-lg">
            <p className="text-sm text-navy-800 font-medium">Flexible Cancellation</p>
            <p className="text-xs text-navy-600 mt-1">Free cancellation up to 24 hours before check-in.</p>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
        <select
          className="w-full md:w-1/2 px-4 py-3 rounded-lg border border-gray-200"
          value={cart.guests}
          onChange={(e) => setCart({ ...cart, guests: parseInt(e.target.value) })}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-8 flex justify-end">
        <button onClick={nextStep} className="px-8 py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition">
          Continue to Room Selection
        </button>
      </div>
    </div>
  );
}