"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is your cancellation policy?",
    a: "We offer free cancellation up to 24 hours before check-in. Cancellations within 24 hours may incur a one-night charge.",
  },
  {
    q: "Do you offer airport transfers?",
    a: "Yes, we provide luxury airport transfers from JFK, LGA, and EWR. Please contact our concierge to arrange.",
  },
  {
    q: "Is breakfast included?",
    a: "Breakfast is included with all suite bookings. Our award-winning restaurant serves from 6:30 AM to 10:30 AM.",
  },
  {
    q: "Are pets allowed?",
    a: "We welcome pets in our Deluxe Rooms and Executive Suites. A pet fee of $75/night applies.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Frequently Asked Questions</h3>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-100 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              aria-controls={`faq-answer-${i}`}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition"
            >
              <span className="font-medium text-navy-900 text-sm">{faq.q}</span>
              <i aria-hidden="true" className={`fas fa-chevron-down text-gray-400 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && (
              <div id={`faq-answer-${i}`} className="px-4 pb-4 text-sm text-gray-600">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}