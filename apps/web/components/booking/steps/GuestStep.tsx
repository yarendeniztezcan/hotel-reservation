"use client";

import { useBooking } from "@/hooks/useBooking";

export default function GuestStep() {
  const { nextStep, prevStep } = useBooking();

  return (
    <div>
      <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6">Guest Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
          <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="John" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
          <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="Doe" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="john@example.com" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
          <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="+1 (555) 000-0000" required />
        </div>
      </div>
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
        <textarea className="w-full px-4 py-3 rounded-lg border border-gray-200 h-24 resize-none" placeholder="Any special requests..." />
      </div>
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <label className="flex items-start space-x-3 cursor-pointer">
          <input type="checkbox" className="mt-1 w-4 h-4 text-gold-500 rounded border-gray-300" required />
          <span className="text-sm text-gray-600">
            I agree to the Terms of Service and Privacy Policy. I consent to receiving booking confirmations via email and SMS.
          </span>
        </label>
      </div>
      <div className="mt-8 flex justify-between">
        <button onClick={prevStep} className="px-6 py-3 border border-gray-200 rounded-lg font-medium hover:bg-gray-50 transition">
          Back
        </button>
        <button onClick={nextStep} className="px-8 py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition">
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}