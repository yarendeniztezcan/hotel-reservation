export default function LocationMap() {
  return (
    <section className="py-20 bg-navy-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-600 tracking-widest uppercase text-sm font-semibold mb-3">Find Us</p>
          <h2 className="font-serif text-4xl font-bold text-navy-900">Location</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl shadow-lg h-96">
              <iframe
                title="Grand Hotel Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.217676750664!2d-73.98784408459418!3d40.75797467932688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-serif font-bold text-lg mb-4">Nearby Attractions</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center space-x-3">
                  <i className="fas fa-walking text-gold-500 w-5" />
                  <span>Times Square — 0.2 mi</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fas fa-walking text-gold-500 w-5" />
                  <span>Central Park — 0.8 mi</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fas fa-walking text-gold-500 w-5" />
                  <span>Broadway Theaters — 0.3 mi</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fas fa-plane text-gold-500 w-5" />
                  <span>JFK Airport — 17 mi</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-serif font-bold text-lg mb-4">Transportation</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center space-x-3">
                  <i className="fas fa-subway text-gold-500 w-5" />
                  <span>Times Sq-42 St Station — 3 min walk</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fas fa-taxi text-gold-500 w-5" />
                  <span>Taxi Stand — Hotel entrance</span>
                </li>
              </ul>
            </div>
            <a
              href="https://www.google.com/maps/dir//Times+Square,+New+York,+NY"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 bg-gold-500 text-navy-900 rounded-lg font-semibold text-center hover:bg-gold-400 transition"
            >
              <i className="fas fa-directions mr-2" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}