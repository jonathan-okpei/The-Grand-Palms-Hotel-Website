/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId, RoomType } from '../../types';
import {
  Maximize,
  Users,
  BedDouble,
  Compass,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';

interface RoomsProps {
  onOpenBooking: () => void;
  selectedRoomId: string;
  onSelectRoom: (roomId: string) => void;
}

const ROOMS_DATA: RoomType[] = [
  {
    id: 'standard',
    name: 'Standard Room',
    price: '$250',
    description: 'Perfect for business executives or solo luxury travelers, our Standard Rooms deliver quiet sophistication and highly optimized comfort. Features custom soundproofing, ambient lighting controls, and premium orthopedic bedding packages.',
    size: '34 m²',
    capacity: '2 Adults',
    bed: '1 King Bed',
    view: 'Lekki Phase 1 Skyline',
    highlights: [
      'Ergonomic workstation space',
      'Smart OTT integrated TV',
      'Ambient custom mood lighting dimmer',
      'Rainfall walk-in jet shower installation'
    ],
    amenities: [
      'Free high-speed premium Wi-Fi',
      'Complimentary gourmet espresso bar',
      'Plush Egyptian bathrobes & slippers',
      'Discreet electronic automated safe box',
      '24-Hour room service delivery access'
    ],
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611891405120-449e7529afb4?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: '$400',
    description: 'An elevated space designed with upgraded elite fixtures and comfortable velvet conversational chairs. Featuring a lavish double vanity layout and beautiful French floor-to-ceiling glass panel windows letting in pure Lagos golden sunlight.',
    size: '48 m²',
    capacity: '2 Adults, 1 Child',
    bed: '1 Super King Bed',
    view: 'Lekki Peninsula & Pool Vistas',
    highlights: [
      'French balcony entrance panels',
      'Plush chaise lounge sitting space',
      'Private keyless wine cellar chilling bar',
      'Lavish custom marble bath with soaking tub'
    ],
    amenities: [
      'Premium Hermès luxury toiletries',
      'Double high-speed Wi-Fi spectrum access',
      'Curated daily fruits and Lagos sweets basket',
      'Express complimentary pressing laundry',
      'Interactive master tablets for lights & room service'
    ],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    price: '$750',
    description: 'Offering private zoning, our Executive Suite provides a completely separated master bedroom and an adjacent formal conference or living workspace. Designed specifically for corporate titans and diplomatic guests.',
    size: '72 m²',
    capacity: '3 Adults',
    bed: '1 Presidential Emperor Bed',
    view: 'Panoramic Lekki Lagoon & City Views',
    highlights: [
      'Private separated parlor zone',
      '6-Seat solid mahogany dining layout',
      'Direct fast keycard VIP Lounge access',
      'Complimentary multi-destination airport transfers'
    ],
    amenities: [
      'Dedicated personal on-call floor butler',
      'Premium custom evening turn-down treats',
      'Nespresso Premium Vertuo barista station',
      'Premium designer bath gels & perfumes',
      'High security double fire resistant entrance safe'
    ],
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    price: '$1,500',
    description: 'The crowning achievement of The Grand Palms Hotel. This master residence commands the entire top floor, providing exceptional levels of security, elite private terraces, and bespoke luxury details crafted to perfection.',
    size: '145 m²',
    capacity: '4 Adults',
    bed: '2 Emperor King Beds',
    view: '360° Lagos Atlantic Shore & City Panorama',
    highlights: [
      'Commanding dual master private suites',
      'Secured guard entrance and private elevator key',
      'Chef-manned private modern galley kitchen',
      'Expansive penthouse open-air sun loungers'
    ],
    amenities: [
      '24/7 Exclusive dedicated private concierge partner',
      'Pre-stocked premier elite bar with Cristal champagne',
      'Unlimited private spa treatments in-suite',
      'Audiophile audio sound setup throughout',
      'Secure bullet-resistant soundproofing engineering'
    ],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export default function Rooms({ onOpenBooking, selectedRoomId, onSelectRoom }: RoomsProps) {
  // We keep a registry of active image indexes for the slideshow in each card
  const [imageIdxs, setImageIdxs] = useState<Record<string, number>>({
    standard: 0,
    deluxe: 0,
    executive: 0,
    presidential: 0,
  });

  const nextImg = (roomId: string, total: number) => {
    setImageIdxs((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] + 1) % total,
    }));
  };

  const prevImg = (roomId: string, total: number) => {
    setImageIdxs((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] - 1 + total) % total,
    }));
  };

  return (
    <div className="pt-24 pb-16 space-y-0 text-navy-950">
      
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden flex items-center justify-center bg-navy-950">
        <div className="absolute inset-0 bg-navy-950/75 z-10" />
        <img
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80"
          alt="The Grand Palms Master Suite"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none opacity-40"
        />
        <div className="relative z-20 text-center text-white px-4 space-y-3">
          <span className="text-gold-400 text-[11px] uppercase tracking-[0.3em] block font-bold">
            Sanctuary & Slumber
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light tracking-[0.06em]">
            Sanctuaries & <span className="italic">Suites</span>
          </h1>
          <div className="w-12 h-[1px] bg-beige-200 mx-auto mt-4" />
        </div>
      </section>

      {/* Nav Tab Anchor Buttons for Smooth Scrolling */}
      <section className="bg-beige-50 border-b border-beige-200 py-3 sticky top-16 z-40 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-1 sm:gap-6 flex-wrap">
          {ROOMS_DATA.map((room) => (
            <button
              id={`tab-anchor-${room.id}`}
              key={room.id}
              onClick={() => {
                onSelectRoom(room.id);
                document.getElementById(`scroll-room-${room.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className={`px-4 py-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] border-b-2 transition-all focus:outline-none cursor-pointer ${
                selectedRoomId === room.id
                  ? 'border-gold-500 text-gold-500 font-bold'
                  : 'border-transparent text-navy-900 hover:text-gold-500/80'
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>
      </section>

      {/* Main Rooms Listing Grid */}
      <section className="py-16 bg-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {ROOMS_DATA.map((room, idx) => {
            const isAlternate = idx % 2 === 1;
            const currentImgIdx = imageIdxs[room.id] || 0;
            const imagesCount = room.images.length;
            
            return (
              <div
                id={`scroll-room-${room.id}`}
                key={room.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-lg border border-beige-200/50 p-6 sm:p-10 shadow-sm transition-all duration-300 hover:shadow-md ${
                  selectedRoomId === room.id ? 'ring-2 ring-gold-500/60 shadow-lg' : ''
                }`}
              >
                
                {/* Image Gallery Slideshow (lg:col-span-7) */}
                <div className={`relative h-[320px] sm:h-[420px] rounded overflow-hidden shadow-md group lg:col-span-7 ${
                  isAlternate ? 'lg:order-last' : ''
                }`}>
                  <img
                    src={room.images[currentImgIdx]}
                    alt={`${room.name} ${currentImgIdx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                  />
                  
                  {/* Banner overlay with stars */}
                  <div className="absolute top-4 left-4 z-20 flex gap-1">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                    ))}
                  </div>

                  {/* Left & Right arrow keys */}
                  {imagesCount > 1 && (
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => prevImg(room.id, imagesCount)}
                        className="p-1.5 rounded-full bg-navy-950/80 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                        aria-label="Previous room image"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => nextImg(room.id, imagesCount)}
                        className="p-1.5 rounded-full bg-navy-950/80 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                        aria-label="Next room image"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}

                  {/* Dot Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-navy-950/60 px-3 py-1.5 rounded-full">
                    {room.images.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => setImageIdxs((p) => ({ ...p, [room.id]: dotIdx }))}
                        className={`w-2 h-2 rounded-full ${
                          dotIdx === currentImgIdx ? 'bg-gold-400' : 'bg-white/40'
                        }`}
                        aria-label={`Go to sub-image ${dotIdx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Living Description Details (lg:col-span-5) */}
                <div className="space-y-6 lg:col-span-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline flex-wrap gap-2">
                      <h2 className="text-2xl sm:text-3xl font-serif">
                        {room.name}
                      </h2>
                      <span className="text-xl sm:text-2xl font-mono text-gold-600 font-semibold">
                        {room.price} <span className="text-[10px] font-sans text-navy-600 uppercase font-light">/ Night</span>
                      </span>
                    </div>
                    <div className="w-10 h-[1px] bg-gold-500" />
                  </div>

                  <p className="text-sm font-sans font-light text-navy-800 leading-relaxed">
                    {room.description}
                  </p>

                  {/* Core specifications grid */}
                  <div className="grid grid-cols-2 gap-4 border-t border-b border-beige-200 py-4 font-mono text-xs text-navy-800">
                    <div className="flex items-center gap-2">
                      <Maximize className="w-4 h-4 text-gold-500" />
                      <span>{room.size} Space</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gold-500" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-gold-500" />
                      <span>{room.bed}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-gold-500" />
                      <span>{room.view}</span>
                    </div>
                  </div>

                  {/* Highlight bullets */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-gold-600 block font-semibold">
                      Luxury Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans font-light">
                      {room.highlights.map((h, hidx) => (
                        <div key={hidx} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-gold-500 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reservation Call buttons */}
                  <div className="pt-4 flex gap-4">
                    <button
                      id={`rooms-list-btn-${room.id}`}
                      onClick={() => {
                        onSelectRoom(room.id);
                        onOpenBooking();
                      }}
                      className="w-full py-3.5 bg-navy-950 text-gold-300 hover:text-white border border-gold-300/40 hover:bg-navy-900 font-mono text-xs uppercase tracking-widest rounded-sm transition-all text-center cursor-pointer"
                    >
                      Inquire Premium Booking
                    </button>
                  </div>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Trust reassurance banner */}
      <section className="bg-navy-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col md:flex-row items-center justify-center gap-6">
          <ShieldCheck className="w-10 h-10 text-gold-400 stroke-1" />
          <p className="text-sm font-sans font-light max-w-xl text-beige-100">
            <strong>Guest Safety Guarantee:</strong> All bookings receive direct premium diplomatic confirmation. Our systems operate on dual independent Lekki generator arrays providing 100% uninterrupted power, cool air, and secure high-speed optics.
          </p>
        </div>
      </section>

    </div>
  );
}
