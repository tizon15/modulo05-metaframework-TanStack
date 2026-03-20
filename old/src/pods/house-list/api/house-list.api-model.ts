export interface House {
  id: string;
  name: string;
  image: string;
  features: string[];
  isBooked: boolean;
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

export interface GetHouseListOptions {
  cache?: RequestCache;
  search?: string;
}
