"use client";

import { useState } from "react";
import { useBooking } from "@/hooks/useBooking";
import DateStep from "@/components/booking/steps/DateStep";
import RoomStep from "@/components/booking/steps/RoomStep";
import GuestStep from "@/components/booking/steps/GuestStep";
import PaymentStep from "@/components/booking/steps/PaymentStep";

const steps = ["Dates", "Room", "Details", "Payment"];

export default function ReservePage() {
  const { step, setStep, cart } = useBooking();

  return (
    <main className="fade-in">
      <section className="bg-navy-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="font-serif text-4xl font-bold mb-4">Book Your Stay</h1>
          <p className="text-gray-300">Complete your reservation in just a few steps</p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0" />
            {steps.map((label, i) => {
              const stepNum = i + 1;
              const isActive = step === stepNum;
              const isCompleted = step > stepNum;
              return (
                <div key={label} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                      isCompleted
                        ? "bg-gold-500 text-white border-gold-500"
                        : isActive
                        ? "bg-white border-gold-500 text-gold-600"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isCompleted ? "✓" : stepNum}
                  </div>
                  <span className={`mt-2 text-xs font-medium ${isActive ? "text-gold-600" : "text-gray-400"}`}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            {step === 1 && <DateStep />}
            {step === 2 && <RoomStep />}
            {step === 3 && <GuestStep />}
            {step === 4 && <PaymentStep />}
          </div>
        </div>
      </section>
    </main>
  );
}