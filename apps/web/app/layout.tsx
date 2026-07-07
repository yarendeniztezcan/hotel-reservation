import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../hooks/useAuth";
import { BookingProvider } from "../hooks/useBooking";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chatbot/ChatWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Grand Hotel — Luxury Reservations",
  description: "Experience world-class hospitality in the heart of Manhattan",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-gray-50 text-gray-800`}>
        <AuthProvider>
          <BookingProvider>
            <Navbar />
            <main className="pt-20 min-h-screen">{children}</main>
            <Footer />
            <ChatWidget />
          </BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}