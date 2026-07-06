"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface Cart {
  checkIn: string | null;
  checkOut: string | null;
  guests: number;
  room: string | null;
}

interface BookingContextType {
  cart: Cart;
  setCart: (cart: Cart) => void;
  step: number;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({ checkIn: null, checkOut: null, guests: 2, room: null });
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <BookingContext.Provider value={{ cart, setCart, step, setStep, nextStep, prevStep }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
}