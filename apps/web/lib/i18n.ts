import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      welcome: "Where Luxury Meets Timeless Elegance",
      subtitle: "Experience world-class hospitality in the heart of Manhattan",
      amenities: "Amenities",
      location: "Location",
      reviews: "Reviews",
    },
  },
  es: {
    translation: {
      welcome: "Donde el Lujo Encuentra la Elegancia",
      subtitle: "Experimente la hospitalidad de clase mundial en el corazón de Manhattan",
      amenities: "Servicios",
      location: "Ubicación",
      reviews: "Reseñas",
    },
  },
  fr: {
    translation: {
      welcome: "Où le Luxe Rencontre l'Élégance",
      subtitle: "Découvrez l'hospitalité de classe mondiale au cœur de Manhattan",
      amenities: "Équipements",
      location: "Emplacement",
      reviews: "Avis",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;