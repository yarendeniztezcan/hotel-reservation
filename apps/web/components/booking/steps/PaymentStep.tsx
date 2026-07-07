"use client";

import { useState, useEffect } from "react";
import { useBooking } from "@/hooks/useBooking";
import PaymentForm from "@/components/booking/PaymentForm";

export default function PaymentStep() {
  const { cart, prevStep } = useBooking();
  const [clientSecret, setClientSecret] = useState("");

  const nights = 2; // Calculate from dates
  const roomPrice = 650; // Fetch from cart.room
  const total = roomPrice * nights;
  const tax = total * 0.15;

  useEffect(() => {
    // API çağrısı render sırasında değil, mount edildikten sonra yapılmalı
    fetch("/api/payments/create-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: Math.round((total + tax) * 100), currency: "usd" }),
    })
      .then((r) => r.json())
      .then((data) => setClientSecret(data.client_secret))
      .catch((error) => console.error("Payment intent failed:", error));
  }, [total, tax]);

  return (
    <div>
      <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6">Payment</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {clientSecret ? (
            <PaymentForm clientSecret={clientSecret} amount={total + tax} />
          ) : (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
            </div>
          )}
        </div>
        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h4 className="font-serif font-bold text-lg text-navy-900 mb-4">Booking Summary</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Room</span>
              <span className="font-medium">Executive Suite</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Nights</span>
              <span className="font-medium">{nights}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Room Rate</span>
              <span className="font-medium">
                ${roomPrice} × {nights}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Taxes & Fees</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-navy-900">Total</span>
                <span className="font-bold text-xl text-gold-600">${(total + tax).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <button onClick={prevStep} className="px-6 py-3 border border-gray-200 rounded-lg font-medium hover:bg-gray-50 transition">
          Back
        </button>
      </div>
    </div>
  );
}