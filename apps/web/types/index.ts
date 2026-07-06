export interface Room {
  id: string;
  name: string;
  type: "deluxe" | "suite" | "presidential";
  description: string;
  priceBase: number;
  capacity: number;
  size: number;
  amenities: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
  hasVirtualTour?: boolean;
  tourUrl?: string;
}

export interface Booking {
  id: string;
  userId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled";
  paymentStatus: "pending" | "paid" | "refunded" | "failed";
  specialRequests?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  userId: string;
  roomId: string;
  rating: number;
  comment: string;
  photos: string[];
  isApproved: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  authProvider: string;
  loyaltyPoints: number;
  role: "guest" | "admin";
}

export interface ChatMessage {
  role: "user" | "bot";
  content: string;
  intent?: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "email" | "sms" | "push";
  title: string;
  body: string;
  status: "queued" | "sent" | "failed";
  sentAt?: string;
}