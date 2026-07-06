// app/page.tsx — Main Page with Google Maps, Hero, Amenities
import { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import QuickBookingBar from "@/components/booking/QuickBookingBar";
import AmenitiesGrid from "@/components/sections/AmenitiesGrid";
import FeaturedSuites from "@/components/sections/FeaturedSuites";
import PhotoGallery from "@/components/gallery/PhotoGallery";
import LocationMap from "@/components/maps/LocationMap";
import ReviewsSection from "@/components/sections/ReviewsSection";

export const metadata: Metadata = {
  title: "Grand Hotel — Luxury Reservations in Manhattan",
  description: "Experience world-class hospitality at Grand Hotel. Book suites, spa, and dining in the heart of NYC.",
  openGraph: {
    title: "Grand Hotel — Luxury Reservations",
    images: ["/og-image.jpg"],
  },
  // Schema.org structured data for Google Hotels
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LodgingReservation",
      name: "Grand Hotel",
      address: {
        "@type": "PostalAddress",
        streetAddress: "123 Luxury Avenue",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10001",
      },
      telephone: "+1-212-555-0199",
      priceRange: "$$$$",
    }),
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <QuickBookingBar />
      <AmenitiesGrid />
      <FeaturedSuites />
      <PhotoGallery />
      <LocationMap />
      <ReviewsSection />
    </main>
  );
}