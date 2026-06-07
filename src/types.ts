/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'dining'
  | 'amenities'
  | 'events'
  | 'gallery'
  | 'testimonials'
  | 'faq'
  | 'contact';

export interface RoomType {
  id: string;
  name: string;
  description: string;
  price: string;
  size: string;
  capacity: string;
  bed: string;
  view: string;
  highlights: string[];
  amenities: string[];
  images: string[];
}

export interface AmenityType {
  title: string;
  description: string;
  iconName: string;
  image: string;
}

export interface TestimonialType {
  id: string;
  name: string;
  role: string;
  company?: string;
  comment: string;
  rating: number;
  avatar: string;
  category: 'guest' | 'corporate' | 'event';
}

export interface FAQType {
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  category: 'exterior' | 'rooms' | 'restaurant' | 'pool' | 'spa' | 'events';
  image: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  roomPreference?: string;
  checkIn?: string;
  checkOut?: string;
  guestsCount?: string;
}
