export interface Room {
  id: string;
  name: string;
  type: "deluxe" | "suite" | "presidential";
  description: string;
  priceBase: number;
  price?: number;
  capacity: number;
  size: number;
  amenities: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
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