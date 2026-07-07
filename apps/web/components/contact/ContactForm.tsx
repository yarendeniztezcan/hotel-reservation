"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset(); // Gönderim sonrası formu temizle
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
          <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-200" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
        <select className="w-full px-4 py-3 rounded-lg border border-gray-200">
          <option>General Inquiry</option>
          <option>Reservation Question</option>
          <option>Feedback</option>
          <option>Special Event</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
        <textarea required className="w-full px-4 py-3 rounded-lg border border-gray-200 h-32 resize-none" />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition"
      >
        {submitted ? "Message Sent!" : "Send Message"}
      </button>
    </form>
  );
}