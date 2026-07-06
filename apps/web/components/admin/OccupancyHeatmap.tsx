"use client";

export default function OccupancyHeatmap() {
  const days = Array(28)
    .fill(0)
    .map((_, i) => {
      const intensity = Math.random();
      return {
        bg:
          intensity > 0.7
            ? "bg-green-500"
            : intensity > 0.4
            ? "bg-green-300"
            : "bg-green-100",
      };
    });

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h3 className="font-serif text-lg font-bold text-navy-900 mb-4">Occupancy Heatmap</h3>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="text-gray-400 py-1">
            {d}
          </div>
        ))}
        {days.map((d, i) => (
          <div key={i} className={`aspect-square rounded ${d.bg} hover:opacity-80 transition cursor-pointer`} />
        ))}
      </div>
    </div>
  );
}