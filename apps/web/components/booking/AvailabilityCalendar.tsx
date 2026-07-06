"use client";

export default function AvailabilityCalendar() {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const status = Math.random() > 0.7 ? "booked" : Math.random() > 0.5 ? "limited" : "available";
    const price = d.getDay() === 0 || d.getDay() === 6 ? 420 : 350;
    days.push({ date: d, status, price });
  }

  return (
    <div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-500 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((d, i) => (
          <div
            key={i}
            className={`aspect-square flex flex-col items-center justify-center rounded-lg text-xs border ${
              d.status === "booked"
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : d.status === "limited"
                ? "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100 cursor-pointer"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gold-50 cursor-pointer"
            }`}
            title={d.status}
          >
            <span className="font-semibold">{d.date.getDate()}</span>
            {d.status !== "booked" && <span className="text-[10px] text-gray-400 mt-1">${d.price}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}