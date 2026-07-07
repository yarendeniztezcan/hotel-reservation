"use client";

import { useEffect, useState } from "react";

interface Booking {
  id: string;
  guest: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: string;
  total: number;
}

export default function BookingCalendar() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Çerez tabanlı yetkilendirme kullanılmalı. Hardcoded bearer token kaldırıldı.
    fetch("/api/admin/bookings")
      .then((r) => {
        if (!r.ok) throw new Error("Veriler getirilemedi");
        return r.json();
      })
      .then((data) => {
        setBookings(data.bookings || []);
      })
      .catch((error) => console.error("Booking error:", error))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-xl font-bold text-navy-900">Booking Calendar</h3>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50">Today</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        {isLoading ? (
          <p className="text-gray-500 py-4">Yükleniyor...</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Booking ID</th>
                <th className="pb-3 font-medium">Guest</th>
                <th className="pb-3 font-medium">Room</th>
                <th className="pb-3 font-medium">Dates</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 font-medium text-navy-900">{b.id}</td>
                  <td className="py-4">{b.guest}</td>
                  <td className="py-4">{b.room}</td>
                  <td className="py-4 text-gray-500">
                    {b.checkIn} → {b.checkOut}
                  </td>
                  <td className="py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        b.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : b.status === "checked_in"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="py-4 font-medium">${b.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}