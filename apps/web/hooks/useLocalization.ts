"use client";

import { useState, useCallback } from "react";

const translations = {
  en: {
    home: "Home",
    suites: "Suites",
    reserve: "Reserve",
    contact: "Contact",
    bookNow: "Book Now",
    checkIn: "Check In",
    checkOut: "Check Out",
    guests: "Guests",
    perNight: "per night",
  },
  es: {
    home: "Inicio",
    suites: "Suites",
    reserve: "Reservar",
    contact: "Contacto",
    bookNow: "Reservar",
    checkIn: "Entrada",
    checkOut: "Salida",
    guests: "Huéspedes",
    perNight: "por noche",
  },
  fr: {
    home: "Accueil",
    suites: "Suites",
    reserve: "Réserver",
    contact: "Contact",
    bookNow: "Réserver",
    checkIn: "Arrivée",
    checkOut: "Départ",
    guests: "Invités",
    perNight: "par nuit",
  },
};

const currencyRates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79 };
const currencySymbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£" };

export function useLocalization() {
  const [lang, setLang] = useState<"en" | "es" | "fr">("en");
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP">("USD");

  const t = useCallback(
    (key: keyof (typeof translations)["en"]) => {
      return translations[lang][key] || key;
    },
    [lang]
  );

  const formatPrice = useCallback(
    (price: number) => {
      const converted = price * currencyRates[currency];
      return `${currencySymbols[currency]}${converted.toLocaleString(undefined, {
        maximumFractionDigits: 0,
      })}`;
    },
    [currency]
  );

  return { lang, setLang, currency, setCurrency, t, formatPrice };
}