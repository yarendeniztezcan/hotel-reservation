"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import StatsCard from "@/components/admin/StatsCard";
import BookingCalendar from "@/components/admin/BookingCalendar";
import RevenueChart from "@/components/admin/RevenueChart";
import OccupancyHeatmap from "@/components/admin/OccupancyHeatmap";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/");
      return;
    }
    fetch("/api/admin/analytics", { headers: { Authorization: `Bearer ${user.token}` } })
      .then((r) => r.json())
      .then(setAnalytics);
  }, [user, router]);

  if (!user || user.role !== "admin") return null;

  return (
    <main className="fade-in bg-gray-50 min-h-screen">
      <section className="bg-navy-900 py-12 px-4">
        <div className="max-w-7xl mx-auto text-white">
          <h1 className="font-serif text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-300 mt-2">Real-time hotel operations and analytics</p>
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatsCard label="Today's Check-ins" value="12" icon="fa-sign-in-alt" color="green" />
            <StatsCard label="Pending Bookings" value="8" icon="fa-clock" color="yellow" />
            <StatsCard label="Occupancy Rate" value="87%" icon="fa-bed" color="blue" />
            <StatsCard label="Today's Revenue" value="$18,450" icon="fa-dollar-sign" color="gold" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <BookingCalendar />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <RevenueChart data={analytics?.revenue} />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <OccupancyHeatmap />
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-4">Guest Demographics</h3>
              <div className="space-y-4">
                {[
                  { label: "Domestic (USA)", pct: 45 },
                  { label: "Europe", pct: 28 },
                  { label: "Asia Pacific", pct: 15 },
                  { label: "Middle East", pct: 8 },
                  { label: "Other", pct: 4 },
                ].map((d) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{d.label}</span>
                      <span className="font-medium">{d.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full">
                      <div className="h-full bg-navy-900 rounded-full transition-all" style={{ width: `${d.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}