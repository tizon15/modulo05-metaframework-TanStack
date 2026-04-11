export interface House {
  id: string;
  name: string;
  image: string;
  amenities: string[];
  isBooked: boolean;
  description: string;
  address: string;
  city: string;
  country: string;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  price: number;
  reviews: Review[];
}
export interface Review {
  id: string;
  author: string;
  date: string;
  comment: string;
  rating: number;
}
