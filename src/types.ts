export type ListingType = 'rent' | 'sale';

export type NigerianCity =
  | 'Lagos'
  | 'Ibadan'
  | 'Ogun'
  | 'Abuja'
  | 'Port Harcourt';

export const NIGERIAN_CITIES: NigerianCity[] = [
  'Lagos',
  'Ibadan',
  'Ogun',
  'Abuja',
  'Port Harcourt',
];

export const PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Duplex',
  'Bungalow',
  'Terrace',
  'Penthouse',
  'Land',
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface Property {
  id: number;
  title: string;
  address: string;
  city: NigerianCity;
  price: number; // Naira. For rentals this is the annual rent.
  listingType: ListingType; // 'rent' | 'sale'
  currency: 'NGN';
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  amenities: string[];
  description?: string;
  videoUrl: string;
  modelUrl: string;
  location: { lat: number; lng: number };
  images: string[];
  verified?: boolean;
  ownerId?: string; // id of the landlord/seller who created it
  createdAt?: string;
}
