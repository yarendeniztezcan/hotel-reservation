"use client";

import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Booking {
  id: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  status: string;
  total: number;
}

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login");
      return;
    }
    if (user) {
      fetch("/api/bookings", { headers: { Authorization: `Bearer ${user.token}` } })
        .then((r) => r.json())
        .then((data) => setBookings(data.bookings || []));
    }
  }, [user, isLoading, router]);

  if (isLoading) return <div className="pt-32 text-center">Loading...</div>;
  if (!user) return null;

  return (
    <main className="fade-in">
      <section className="bg-navy-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-white">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center text-navy-900 text-3xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold">{user.name}</h1>
              <p className="text-gray-300">{user.email}</p>
              <div className="flex items-center mt-2 space-x-4">
                <span className="px-3 py-1 bg-gold-500/20 text-gold-300 rounded-full text-xs font-medium">Gold Member</span>
                <span className="text-sm text-gray-300">
                  <i className="fas fa-star text-gold-400 mr-1" />
                  {user.loyaltyPoints} Points
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Your Bookings</h3>
              <div className="space-y-4">
                {bookings.length === 0 && (
                  <p className="text-gray-500">
                    No bookings yet.{" "}
                    <button onClick={() => router.push("/suites")} className="text-gold-600 underline">
                      Book your first stay
                    </button>
                    .
                  </p>
                )}
                {bookings.map((b) => (
                  <div key={b.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-navy-100 rounded-lg flex items-center justify-center">
                        <i className="fas fa-bed text-navy-600 text-xl" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy-900">Booking {b.id}</p>
                        <p className="text-sm text-gray-500">
                          {b.roomName} · {b.checkIn} to {b.checkOut}
                        </p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">{b.status}</span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 flex space-x-3">
                      <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">View Details</button>
                      <button className="px-4 py-2 bg-gold-500 text-navy-900 rounded-lg text-sm font-medium hover:bg-gold-400">Download Invoice</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
                <h4 className="font-semibold text-navy-900 mb-4">Loyalty Progress</h4>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Gold Member</span>
                  <span className="text-gold-600 font-medium">
                    {user.loyaltyPoints} / 5000
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-500 rounded-full transition-all"
                    style={{ width: `${Math.min((user.loyaltyPoints / 5000) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">Earn {5000 - user.loyaltyPoints} more points for Platinum</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h4 className="font-semibold text-navy-900 mb-4">Quick Actions</h4>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push("/reserve")}
                    className="w-full py-2 bg-navy-900 text-white rounded-lg text-sm hover:bg-navy-800 transition"
                  >
                    Make a Reservation
                  </button>
                  <button className="w-full py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition">Edit Profile</button>
                  <button className="w-full py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition">Change Password</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}