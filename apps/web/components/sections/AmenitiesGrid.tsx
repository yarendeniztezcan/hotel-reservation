const amenities = [
  { icon: "fa-spa", label: "Luxury Spa" },
  { icon: "fa-utensils", label: "Fine Dining" },
  { icon: "fa-water", label: "Infinity Pool" },
  { icon: "fa-dumbbell", label: "Fitness Center" },
  { icon: "fa-concierge-bell", label: "24/7 Concierge" },
  { icon: "fa-wifi", label: "High-Speed WiFi" },
];

export default function AmenitiesGrid() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-600 tracking-widest uppercase text-sm font-semibold mb-3">World-Class Facilities</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900">Amenities</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {amenities.map((a) => (
            <div key={a.label} className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto bg-gold-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-gold-500 transition duration-300">
                <i className={`fas ${a.icon} text-gold-600 text-2xl group-hover:text-white transition`} />
              </div>
              <p className="text-sm font-medium text-gray-700">{a.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}