
export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  image: string;
  // Fix: Added 'Luxury' and 'Nature' to support all tours in constants.tsx
  category: 'Beach' | 'Mountain' | 'City' | 'Cultural' | 'Adventure' | 'Luxury' | 'Nature';
  rating: number;
  reviews: number;
  itinerary: ItineraryItem[];
  highlights: string[];
}

export interface ItineraryItem {
  day: number;
  title: string;
  details: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BookingData {
  packageId: string;
  date: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
}